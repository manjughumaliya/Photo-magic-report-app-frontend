import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

export default function FirstScreen({ navigation }) {
  const [shipName, setShipName] = useState("");
  const [port, setPort] = useState("");
  const [surveyor, setSurveyor] = useState("");
  const [shipType, setShipType] = useState("");
  const [logo, setLogo] = useState(null);
const [shipImage, setShipImage] = useState(null);

  const today = new Date().toLocaleDateString();
  const pickImage = async (setImage) => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    alert("Permission to access gallery is required!");
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [4, 4],
    quality: 0.8,
  });

  if (!result.canceled) {
    setImage(result.assets[0].uri);
  }
};

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* HEADER */}
        <View style={styles.headerWrapper}>
        <View style={styles.header}>
          <TouchableOpacity
             style={styles.logoBox}
            onPress={() => pickImage(setLogo)}
          >
            {logo ? (
            <Image source={{ uri: logo }} style={styles.logoImage} />
            ) : (
            <Text style={styles.logoText}>Upload Logo</Text>
            )}
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.powered}>Powered by</Text>
            <Text style={styles.brand}>Fathom Marine</Text>
          </View>

          <Text style={styles.date}>{today}</Text>
        </View>
        </View>

        {/* SHIP NAME */}
        <View style={styles.card}>
          <Text style={styles.label}>Ship Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter ship name"
            value={shipName}
            onChangeText={setShipName}
          />
        </View>

        {/* INFORMATION */}
        <Text style={styles.sectionTitle}>Information</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Port Inspected</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter port name"
            value={port}
            onChangeText={setPort}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Surveyor / Inspector Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter surveyor name"
            value={surveyor}
            onChangeText={setSurveyor}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Type of Ship</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter ship type"
            value={shipType}
            onChangeText={setShipType}
          />
        </View>

        {/* UPLOAD SHIP PHOTO */}
        <TouchableOpacity
  style={styles.uploadCard}
  onPress={() => pickImage(setShipImage)}
>
  {shipImage ? (
    <Image source={{ uri: shipImage }} style={styles.shipImage} />
  ) : (
    <Text style={styles.uploadText}>Upload Ship Photo</Text>
  )}
</TouchableOpacity>


        {/* SUMMARY CARD */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryText}>Ship Name: {shipName || "-"}</Text>
          <Text style={styles.summaryText}>Port Name: {port || "-"}</Text>
          <Text style={styles.summaryText}>Surveyor: {surveyor || "-"}</Text>
          <Text style={styles.summaryText}>Date: {today}</Text>
        </View>

        {/* CONTINUE BUTTON */}
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => navigation.navigate("SecondScreen")}
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerItem}>
          <Ionicons name="document-text-outline" size={22} color="#1e90ff" />
          <Text style={styles.footerActive}>PhotoReport</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.footerItem}
          onPress={() => navigation.navigate("Profile")}
        >
          <Ionicons name="person-outline" size={22} color="#777" />
          <Text style={styles.footerText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f2f6ff",
  },
  container: {
    padding: 16,
    paddingBottom: 100,
  },
  headerWrapper: {
  backgroundColor: "#1e90ff",
  borderRadius: 5,
  padding: 4,
  marginBottom: 50,
  marginTop: 15,   // 👈 ADD THIS (pushes header down)
},
  header: {
    backgroundColor: "#1e90ff",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 0,
  },
  logoBox: {
    width: 60,
    height: 60,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    color: "#fff",
    fontSize: 11,
    textAlign: "center",
  },
  logoImage: {
  width: "100%",
  height: "100%",
  borderRadius: 10,
},
  shipImage: {
  width: "100%",
  height: "100%",
  borderRadius: 12,
},
  headerText: {
    flex: 1,
    marginLeft: 12,
  },
  powered: {
    color: "#e0f0ff",
    fontSize: 12,
  },
  brand: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  date: {
    color: "#fff",
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginVertical: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    marginBottom: 6,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    fontSize: 15,
  },
  uploadCard: {
    height: 140,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 15,
    backgroundColor: "#fff",
  },
  uploadText: {
    marginTop: 8,
    color: "#666",
  },
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  summaryText: {
    fontSize: 14,
    marginBottom: 4,
  },
  continueBtn: {
    backgroundColor: "#1e90ff",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  continueText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#fff",
    flexDirection: "row",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  footerItem: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#777",
  },
  footerActive: {
    fontSize: 12,
    color: "#1e90ff",
    fontWeight: "bold",
  },
});
