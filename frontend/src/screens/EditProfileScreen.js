
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";

import API_URL from "../services/api";

export default function EditProfileScreen({ route, navigation }) {
  const { profile, token } = route.params;

  const [phone, setPhone] = useState(profile.phone || "");
  const [branch, setBranch] = useState(profile.branch || "");
  const [course, setCourse] = useState(profile.course || "");
  const [graduationYear, setGraduationYear] = useState(
    profile.graduationYear ? String(profile.graduationYear) : ""
  );
  const [saving, setSaving] = useState(false);

  const handleUpdate = async () => {
    if (!phone.trim() || !branch.trim() || !course.trim() || !graduationYear.trim()) {
      Alert.alert("Validation Error", "Please fill all fields.");
      return;
    }

    const year = Number(graduationYear);

    if (!Number.isInteger(year)) {
      Alert.alert("Invalid Year", "Enter a valid graduation year.");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(`${API_URL}/students/profile`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          phone: phone.trim(),
          branch: branch.trim(),
          course: course.trim(),
          graduationYear: year,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      Alert.alert("Success", "Profile updated successfully!", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Edit Your Profile</Text>

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        placeholder="Enter phone number"
      />

      <Text style={styles.label}>Branch</Text>
      <TextInput
        style={styles.input}
        value={branch}
        onChangeText={setBranch}
        placeholder="Enter branch"
      />

      <Text style={styles.label}>Course</Text>
      <TextInput
        style={styles.input}
        value={course}
        onChangeText={setCourse}
        placeholder="Enter course"
      />

      <Text style={styles.label}>Graduation Year</Text>
      <TextInput
        style={styles.input}
        value={graduationYear}
        onChangeText={setGraduationYear}
        keyboardType="number-pad"
        placeholder="Enter graduation year"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleUpdate}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Save Changes</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 7,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 13,
    fontSize: 16,
    marginBottom: 18,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
