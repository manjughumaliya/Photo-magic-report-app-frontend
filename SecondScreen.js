import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";

export default function SecondScreen({ navigation }) {
  const [images, setImages] = useState([]);
  const [photosPerPage, setPhotosPerPage] = useState("");

  // 📷 Camera
  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 1,
    });

    if (!result.canceled) {
      setImages((prev) => [...prev, result.assets[0]]);
    }
  };

  // 🖼 Gallery (multiple images)
  const openGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImages((prev) => [...prev, ...result.assets]);
    }
  };

  const handleDeleteImage = (index) => {
  Alert.alert(
    "Delete Image",
    "Do you want to delete this image?",
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          const updated = [...images];
          updated.splice(index, 1);
          setImages(updated);
        },
      },
    ]
  );
};

  // ⬆ Upload → Third Screen
  const handleUpload = () => {
    if (!photosPerPage) {
      Alert.alert("Please select number of photos per page");
      return;
    }

    navigation.navigate("Third", {
      images,
      photosPerPage,
    });
  };

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.topSpace}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
      </View>
      </View>

      {/* HEADING */}
      <Text style={styles.heading}>Photo Report</Text>

      {/* CAMERA & GALLERY */}
      <View style={styles.mediaContainer}>
        <TouchableOpacity style={styles.mediaBox} onPress={openCamera}>
          <Ionicons name="camera" size={28} color="#1E90FF" />
          <Text style={styles.mediaText}>Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.mediaBox} onPress={openGallery}>
          <Ionicons name="images" size={28} color="#1E90FF" />
          <Text style={styles.mediaText}>Gallery</Text>
        </TouchableOpacity>
      </View>

      {/* PHOTOS PER PAGE */}
      <View style={styles.dropdownWrapper}>
        <Text style={styles.label}>Number of photos on 1 page?</Text>

        <View style={styles.pickerBox}>
          <Picker
            selectedValue={photosPerPage}
            onValueChange={(itemValue) => setPhotosPerPage(itemValue)}
          >
            <Picker.Item label="Select" value="" />
            <Picker.Item label="1" value={1} />
            <Picker.Item label="2" value={2} />
            <Picker.Item label="4" value={4} />
            <Picker.Item label="6" value={6} />
            <Picker.Item label="8" value={8} />
          </Picker>
        </View>
      </View>

      {/* IMAGE PREVIEW */}

      {images.length > 0 && (
  <View style={styles.grid}>
    {images.map((img, index) => (
      <TouchableOpacity
        key={index}
        style={styles.gridBox}
        onPress={() => handleDeleteImage(index)}
      >
        <Image source={{ uri: img.uri }} style={styles.gridImage} />
      </TouchableOpacity>
    ))}
  </View>
)}

      {/* UPLOAD */}
      <TouchableOpacity style={styles.uploadBtn} onPress={handleUpload}>
        <Text style={styles.uploadText}>Upload</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  topSpace: {
    marginTop: 30,
  },
  header: {
    height: 55,
    justifyContent: "center",
    paddingHorizontal: 15,
    backgroundColor: "#1e90ff"
  },

  heading: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 15,
  },

  mediaContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 10,
  },

  mediaBox: {
    width: 120,
    height: 90,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  mediaText: {
    marginTop: 6,
    fontSize: 14,
  },

  dropdownWrapper: {
    alignItems: "center",
    marginTop: 25,
  },

  label: {
    marginBottom: 8,
    fontSize: 15,
  },

  pickerBox: {
    width: "80%",
    borderWidth: 1,
    borderRadius: 8,
  },

  grid: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  paddingHorizontal: 15,
  marginTop: 15,
},

gridBox: {
  width: "48%",
  height: 120,
  borderWidth: 1.5,
  borderRadius: 12,
  marginBottom: 15,
  overflow: "hidden",
},

gridImage: {
  width: "100%",
  height: "100%",
  resizeMode: "cover",
},

  previewImage: {
    width: "30%",
    height: 100,
    margin: "1.5%",
    borderRadius: 6,
  },

  uploadBtn: {
    backgroundColor: "#1E90FF",
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  uploadText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});