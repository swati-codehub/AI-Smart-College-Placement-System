
import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";

import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import { File, UploadType } from "expo-file-system";
import API_URL from "../services/api";

export default function ResumeScreen({ route }) {
  const AUTH_TOKEN = route.params?.token;

  const [resume, setResume] = useState(null);
  const [serverResume, setServerResume] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch Resume
  const fetchResume = useCallback(async () => {
    if (!AUTH_TOKEN) return;

    try {
      const response = await fetch(
        `${API_URL}/students/resume`,
        {
          headers: {
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setServerResume(data.resume);
      } else if (response.status === 404) {
        setServerResume(null);
      } else {
        Alert.alert("Error", data.message || "Unable to fetch resume");
      }
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  }, [AUTH_TOKEN]);

  useEffect(() => {
    fetchResume();
  }, [fetchResume]);

  // Select Resume
  const selectResume = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ],
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const file = result.assets[0];
      console.log("PICKED FILE:", file);
console.log("FILE URI:", file.uri);
console.log("FILE NAME:", file.name);
console.log("FILE SIZE:", file.size);

      if (!file.size || file.size <= 0) {
        Alert.alert("Error", "Invalid or empty file");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        Alert.alert("Error", "File size must not exceed 5 MB");
        return;
      }

      setResume(file);
      Alert.alert("Success", "Resume selected successfully");
    } catch (error) {
      Alert.alert("Error", "Unable to select resume");
    }
  };

const uploadResume = async () => {
  if (!resume) {
    Alert.alert("Error", "Please select a resume first");
    return;
  }

  if (!AUTH_TOKEN) {
    Alert.alert("Authentication Error", "Please login first");
    return;
  }

  try {
    setLoading(true);

    // Check actual file information
    const fileInfo = await FileSystem.getInfoAsync(resume.uri);

    console.log("FILE INFO:", fileInfo);

    if (!fileInfo.exists || fileInfo.isDirectory) {
      throw new Error("Resume file not found");
    }

    // Create file object
    const file = new File(resume.uri);

    // Upload resume
    const result = await file.upload(
      `${API_URL}/students/resume`,
      {
        httpMethod: "POST",
        uploadType: UploadType.MULTIPART,
        fieldName: "resume",
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
      }
    );

    let data = {};

    try {
      data = JSON.parse(result.body || "{}");
    } catch {
      throw new Error("Invalid server response");
    }

    if (result.status < 200 || result.status >= 300) {
      throw new Error(
        data.message || "Resume upload failed"
      );
    }

    setServerResume(data.resume);
    setResume(null);

    Alert.alert(
      "Success",
      "Resume uploaded successfully!"
    );

  } catch (error) {
    console.log("Upload Error:", error);

    Alert.alert(
      "Upload Failed",
      error.message || "Something went wrong"
    );

  } finally {
    setLoading(false);
  }
};


  // Download Resume
  const downloadResume = async () => {
    if (!serverResume || !AUTH_TOKEN) {
      Alert.alert("Error", "No resume available");
      return;
    }

    try {
      setLoading(true);

      const fileName = serverResume.fileName || "MyResume.pdf";
      const safeFileName = fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
      const fileUri = FileSystem.documentDirectory + safeFileName;

      const result = await FileSystem.downloadAsync(
        `${API_URL}/students/resume/download`,
        fileUri,
        {
          headers: {
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
        }
      );

      if (result.status !== 200) {
        throw new Error("Resume download failed");
      }

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(result.uri);
      } else {
        Alert.alert("Success", "Resume downloaded successfully");
      }
    } catch (error) {
      Alert.alert("Download Failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  // Remove Selected File
  const removeSelectedResume = () => {
    setResume(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Resume</Text>

      <Text style={styles.subtitle}>
        Upload and manage your professional resume.
      </Text>

      <View style={styles.card}>
        <Text style={styles.icon}>📄</Text>

        <Text style={styles.cardTitle}>
          {resume
            ? resume.name
            : serverResume
            ? serverResume.fileName
            : "No Resume Uploaded"}
        </Text>

        <Text style={styles.description}>
          {resume
            ? "Resume selected. Ready to upload."
            : serverResume
            ? "Your resume is saved on the server."
            : "Select your latest resume."}
        </Text>

        {resume && (
          <Text style={styles.fileSize}>
            File Size: {(resume.size / 1024).toFixed(2)} KB
          </Text>
        )}

        {serverResume && (
          <>
            <Text style={styles.status}>Status: Uploaded</Text>

            <TouchableOpacity
              style={styles.uploadButton}
              onPress={downloadResume}
              disabled={loading}
            >
              <Text style={styles.buttonText}>Download Resume</Text>
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity
          style={styles.uploadButton}
          onPress={selectResume}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {resume ? "Choose Another Resume" : "Select Resume"}
          </Text>
        </TouchableOpacity>

        {resume && (
          <>
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={uploadResume}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Upload Resume</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.removeButton}
              onPress={removeSelectedResume}
            >
              <Text style={styles.removeText}>
                Remove Selected File
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Resume Guidelines</Text>
        <Text style={styles.infoText}>• PDF or Word format.</Text>
        <Text style={styles.infoText}>• Maximum size: 5 MB.</Text>
        <Text style={styles.infoText}>• Keep your resume updated.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#172554",
    marginTop: 20,
  },
  subtitle: {
    color: "#64748B",
    marginTop: 5,
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
    elevation: 3,
  },
  icon: {
    fontSize: 45,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 10,
    textAlign: "center",
  },
  description: {
    color: "#64748B",
    textAlign: "center",
    marginBottom: 20,
  },
  fileSize: {
    color: "#475569",
    marginBottom: 10,
  },
  status: {
    color: "#16A34A",
    marginBottom: 15,
  },
  uploadButton: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  removeButton: {
    marginTop: 15,
    padding: 10,
  },
  removeText: {
    color: "#DC2626",
    fontWeight: "600",
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 15,
    marginTop: 25,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 12,
  },
  infoText: {
    color: "#475569",
    marginBottom: 8,
  },
});
