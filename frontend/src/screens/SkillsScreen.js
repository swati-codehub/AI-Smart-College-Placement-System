import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

export default function SkillsScreen() {
  const [technicalSkills, setTechnicalSkills] = useState([
    "JavaScript",
    "Python",
    "React Native",
  ]);

  const [softSkills, setSoftSkills] = useState([
    "Communication",
    "Teamwork",
  ]);

  const [skill, setSkill] = useState("");
  const [category, setCategory] = useState("Technical");
  const [editingSkill, setEditingSkill] = useState(null);

  const addSkill = () => {
    const value = skill.trim();

    if (!value) {
      Alert.alert("Error", "Please enter a skill");
      return;
    }

    const skills =
      category === "Technical" ? technicalSkills : softSkills;

    if (editingSkill) {
      const duplicate = skills.some(
        (s) =>
          s.toLowerCase() === value.toLowerCase() &&
          s !== editingSkill.item
      );

      if (duplicate) {
        Alert.alert("Error", "Skill already exists");
        return;
      }

      if (category === "Technical") {
        setTechnicalSkills(
          technicalSkills.map((s) =>
            s === editingSkill.item ? value : s
          )
        );
      } else {
        setSoftSkills(
          softSkills.map((s) =>
            s === editingSkill.item ? value : s
          )
        );
      }

      setEditingSkill(null);
      setSkill("");
      return;
    }

    if (
      skills.some(
        (s) => s.toLowerCase() === value.toLowerCase()
      )
    ) {
      Alert.alert("Error", "Skill already exists");
      return;
    }

    if (category === "Technical") {
      setTechnicalSkills([...technicalSkills, value]);
    } else {
      setSoftSkills([...softSkills, value]);
    }

    setSkill("");
  };

  const editSkill = (item, type) => {
    setSkill(item);
    setCategory(type);
    setEditingSkill({ item, type });
  };

  const cancelEdit = () => {
    setEditingSkill(null);
    setSkill("");
  };

  const getSkillsForAPI = () => {
  return [
    ...technicalSkills.map((name) => ({
      name,
      category: "technical",
    })),
    ...softSkills.map((name) => ({
      name,
      category: "soft",
    })),
  ];
};

  const deleteSkill = (item, type) => {
    Alert.alert(
      "Delete Skill",
      `Are you sure you want to delete ${item}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            if (type === "Technical") {
              setTechnicalSkills(
                technicalSkills.filter((s) => s !== item)
              );
            } else {
              setSoftSkills(
                softSkills.filter((s) => s !== item)
              );
            }

            if (
              editingSkill &&
              editingSkill.item === item &&
              editingSkill.type === type
            ) {
              cancelEdit();
            }
          },
        },
      ]
    );
  };

  const renderSkills = (skills, type) => (
    <View style={styles.skillList}>
      {skills.length === 0 ? (
        <Text style={styles.emptyText}>
          No skills added yet.
        </Text>
      ) : (
        skills.map((item) => (
          <View key={item} style={styles.skillItem}>
            <Text style={styles.skillText}>{item}</Text>

            <View style={styles.actionRow}>
              <TouchableOpacity
                onPress={() => editSkill(item, type)}
              >
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => deleteSkill(item, type)}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>My Skills</Text>

      <Text style={styles.subtitle}>
        Manage your technical and soft skills
      </Text>

      <Text style={styles.label}>Select Category</Text>

      <View style={styles.categoryRow}>
        {["Technical", "Soft"].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.categoryButton,
              category === item && styles.activeButton,
            ]}
            onPress={() => {
              setCategory(item);
              if (editingSkill) {
                cancelEdit();
              }
            }}
          >
            <Text
              style={[
                styles.categoryText,
                category === item && styles.activeText,
              ]}
            >
              {item} Skills
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>
        {editingSkill ? "Edit Skill" : "Add New Skill"}
      </Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter skill name"
          value={skill}
          onChangeText={setSkill}
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={addSkill}
        >
          <Text style={styles.addButtonText}>
            {editingSkill ? "Update" : "Add"}
          </Text>
        </TouchableOpacity>
      </View>

      {editingSkill && (
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={cancelEdit}
        >
          <Text style={styles.cancelText}>Cancel Edit</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.sectionTitle}>
        Technical Skills
      </Text>
      {renderSkills(technicalSkills, "Technical")}

      <Text style={styles.sectionTitle}>
        Soft Skills
      </Text>
      {renderSkills(softSkills, "Soft")}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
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
  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 10,
    color: "#334155",
  },
  categoryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 25,
  },
  categoryButton: {
    flex: 1,
    padding: 13,
    borderRadius: 10,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
  },
  activeButton: {
    backgroundColor: "#2563EB",
  },
  categoryText: {
    color: "#334155",
    fontWeight: "600",
  },
  activeText: {
    color: "#FFFFFF",
  },
  inputRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 15,
  },
  input: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 12,
  },
  addButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 20,
    justifyContent: "center",
    borderRadius: 10,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  cancelButton: {
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  cancelText: {
    color: "#64748B",
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 12,
    marginTop: 10,
  },
  skillList: {
    marginBottom: 25,
  },
  skillItem: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  skillText: {
    fontSize: 15,
    color: "#334155",
    flex: 1,
  },
  actionRow: {
    flexDirection: "row",
    gap: 15,
  },
  editText: {
    color: "#2563EB",
    fontWeight: "600",
  },
  deleteText: {
    color: "#DC2626",
    fontWeight: "600",
  },
  emptyText: {
    color: "#64748B",
    padding: 12,
  },
});
