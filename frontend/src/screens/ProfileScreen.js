
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
} from "react-native";

import API_URL from "../services/api";

export default function ProfileScreen({ token, navigation }) {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/students/profile`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch profile");
      }

      setStudent(data.student);
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [token]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text>Loading Profile...</Text>
      </View>
    );
  }

  if (!student) {
    return (
      <View style={styles.center}>
        <Text>Profile not available.</Text>
        <TouchableOpacity style={styles.button} onPress={fetchProfile}>
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.avatar}>
          {student.name?.charAt(0)?.toUpperCase() || "S"}
        </Text>
        <Text style={styles.name}>{student.name}</Text>
        <Text style={styles.email}>{student.email}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Student Information</Text>

        <ProfileItem label="Roll Number" value={student.rollNumber} />
        <ProfileItem label="Phone" value={student.phone} />
        <ProfileItem label="Branch" value={student.branch} />
        <ProfileItem label="Course" value={student.course} />
        <ProfileItem
          label="Graduation Year"
          value={student.graduationYear}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Skills</Text>

        {student.skills?.length > 0 ? (
          student.skills.map((skill, index) => (
            <Text key={index} style={styles.skill}>
              {skill.name} ({skill.category})
            </Text>
          ))
        ) : (
          <Text style={styles.value}>No skills added yet.</Text>
        )}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate("EditProfile", {
            profile: student,
            token:token,
          })
        }
      >
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.refreshButton}
        onPress={fetchProfile}
      >
        <Text style={styles.refreshText}>Refresh Profile</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function ProfileItem({ label, value }) {
  return (
    <View style={styles.item}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || "Not added"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    backgroundColor: "#2563EB",
    borderRadius: 16,
    padding: 25,
    alignItems: "center",
    marginBottom: 18,
  },
  avatar: {
    backgroundColor: "#FFFFFF",
    color: "#2563EB",
    width: 75,
    height: 75,
    borderRadius: 40,
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 12,
    overflow: "hidden",
  },
  name: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },
  email: {
    color: "#DBEAFE",
    marginTop: 5,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    marginBottom: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 15,
  },
  item: {
    marginBottom: 14,
  },
  label: {
    color: "#64748B",
    fontSize: 13,
  },
  value: {
    color: "#1E293B",
    fontSize: 16,
    marginTop: 3,
  },
  skill: {
    color: "#1E293B",
    backgroundColor: "#DBEAFE",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  refreshButton: {
    padding: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  refreshText: {
    color: "#2563EB",
    fontWeight: "bold",
  },
});
