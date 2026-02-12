import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";

export default function ProfileScreen({ navigation, route }) {
  const [profileImage, setProfileImage] = useState(null);

  // This will come from backend later
  const user = route.params?.user || {
    name: "Name",
    role: "Role",
    specialization: ["Pre", "Oil & Gas", "SOLAS"],
    experience: "8 years maritime surveying",
    profileImage: null,
  }

    const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  
  };

  return (
    <ScrollView style={styles.container}>

      {/* 🔵 Header */}
      <View style={styles.topSpace}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile Preview</Text>
      </View>
      </View>

      {/* 👤 Profile Card */}
      <View style={styles.profileCard}>

        {/* Profile Image */}
        <View style={styles.imageWrapper}>

  <TouchableOpacity style={styles.uploadCircle} onPress={pickImage}>
    {profileImage ? (
      <Image source={{ uri: profileImage }} style={styles.profileImage} />
    ) : (
      <Text style={styles.uploadText}>Upload Profile Pic</Text>
    )}
  </TouchableOpacity>
        </View>

        {/* Name */}
        <Text style={styles.name}>{user.name}</Text>

        {/* Role */}
        <Text style={styles.role}>{user.role}</Text>
      </View>

      {/* 📌 Specializations Card */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Specializations</Text>

        <View style={styles.tagContainer}>
          {user.specialization.map((item, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 📌 Experience Card */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Experience</Text>
        <Text style={styles.experienceText}>{user.experience}</Text>
      </View>

      {/* ✏ Edit Button */}
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate("EditProfile")}
      >
        <Ionicons name="create-outline" size={20} color="#fff" />
        <Text style={styles.editText}>Edit Profile</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f7",
  },

  header: {
    backgroundColor: "#2e86de",
    paddingVertical: 20,
    alignItems: "center",
  },
  topSpace: {
    marginTop: 30,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  profileCard: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    elevation: 5,
  },

  imageWrapper: {
    position: "relative",
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  uploadIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#2e86de",
    padding: 6,
    borderRadius: 20,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
  },

  role: {
    fontSize: 15,
    color: "gray",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },

  tagContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  tag: {
    backgroundColor: "#e3f2fd",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },

  tagText: {
    color: "#2e86de",
    fontSize: 13,
  },

  experienceText: {
    fontSize: 14,
    color: "#555",
  },

  editButton: {
    flexDirection: "row",
    backgroundColor: "#2e86de",
    padding: 15,
    borderRadius: 30,
    alignSelf: "flex-end",
    marginRight: 20,
    marginBottom: 30,
    alignItems: "center",
    elevation: 5,
  },

  editText: {
    color: "#fff",
    marginLeft: 8,
    fontWeight: "bold",
  },
  uploadCircle: {
  width: 120,
  height: 120,
  borderRadius: 60,
  backgroundColor: "#e3f2fd",
  justifyContent: "center",
  alignItems: "center",
  borderWidth: 2,
  borderColor: "#2e86de",
},

profileImage: {
  width: 120,
  height: 120,
  borderRadius: 60,
},

uploadText: {
  textAlign: "center",
  color: "#2e86de",
  fontSize: 13,
  paddingHorizontal: 10,
},
});