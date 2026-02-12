import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function EditProfileScreen({ navigation, route }) {
  // Email coming from login page
  const { email } = route.params || {};

  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    phone: "",
    baseLocation: "",
    role: "",
    employeeId: "",
    experience: "",
    specializations: [],
  });

  const specializationOptions = [
    "Pre-Purchase",
    "Oil & Gas",
    "SOLAS",
    "Dry Dock",
    "ISM Audit",
    "Hull Inspection",
  ];

  const toggleSpecialization = (item) => {
    if (formData.specializations.includes(item)) {
      setFormData({
        ...formData,
        specializations: formData.specializations.filter(
          (spec) => spec !== item
        ),
      });
    } else {
      setFormData({
        ...formData,
        specializations: [...formData.specializations, item],
      });
    }
  };

  const handleSave = () => {
    // You can send this to backend here
    console.log("Saved Data:", formData);

    navigation.goBack(); // Go back to profile preview
  };

  return (
    <ScrollView style={styles.container}>

      {/* 🔵 Header */}
            <View style={styles.topSpace}>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Edit Profile</Text>
            </View>
            </View>

      {/* Name Section */}
      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Name"
          value={formData.name}
          onChangeText={(text) => setFormData({ ...formData, name: text })}
        />
      </View>

      {/* Surname */}
      <View style={styles.card}>
        <Text style={styles.label}>Surname</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Surname"
          value={formData.surname}
          onChangeText={(text) => setFormData({ ...formData, surname: text })}
        />
      </View>

      {/* Email (Auto Fetch - Not Editable) */}
      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} value={email} editable={false} />
      </View>

      {/* Phone */}
      <View style={styles.card}>
        <Text style={styles.label}>Phone</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Phone Number"
          keyboardType="numeric"
          value={formData.phone}
          onChangeText={(text) => setFormData({ ...formData, phone: text })}
        />
      </View>

      {/* Base Location */}
      <View style={styles.card}>
        <Text style={styles.label}>Base Location</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Base Location"
          value={formData.baseLocation}
          onChangeText={(text) =>
            setFormData({ ...formData, baseLocation: text })
          }
        />
      </View>

      {/* Specializations */}
      <View style={styles.card}>
        <Text style={styles.label}>Specializations</Text>
        {specializationOptions.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.checkboxRow}
            onPress={() => toggleSpecialization(item)}
          >
            <Ionicons
              name={
                formData.specializations.includes(item)
                  ? "checkbox"
                  : "square-outline"
              }
              size={22}
              color="#2F80ED"
            />
            <Text style={styles.checkboxText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Role */}
      <View style={styles.card}>
        <Text style={styles.label}>Role / Designation</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Role"
          value={formData.role}
          onChangeText={(text) => setFormData({ ...formData, role: text })}
        />
      </View>

      {/* Employee ID */}
      <View style={styles.card}>
        <Text style={styles.label}>Employee ID</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Employee ID"
          value={formData.employeeId}
          onChangeText={(text) =>
            setFormData({ ...formData, employeeId: text })
          }
        />
      </View>

      {/* Experience */}
      <View style={styles.card}>
        <Text style={styles.label}>Experience</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Years of Experience"
          value={formData.experience}
          onChangeText={(text) =>
            setFormData({ ...formData, experience: text })
          }
        />
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Save Profile</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF4FF", // Light Blue Background
  },
  header: {
    backgroundColor: "#2e86de",
    paddingVertical: 20,
    alignItems: "center",
  },
    topSpace: {
    marginTop:30,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    marginHorizontal: 15,
    marginTop: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 10,
    padding: 10,
    backgroundColor: "#F9F9F9",
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
  },
  checkboxText: {
    marginLeft: 10,
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: "#2F80ED",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    elevation: 5,
  },
  saveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});