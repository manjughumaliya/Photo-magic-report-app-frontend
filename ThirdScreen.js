import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";

export default function ThirdScreen({ navigation, route }) {
  const { images ,photosPerPage } = route.params; // images and photosPerPage coming from previous screen

  const [page, setPage] = useState(1);
  const [exportType, setExportType] = useState("");
  const [descriptions, setDescriptions] = useState({});
 
  const totalPages = Math.ceil(images.length / photosPerPage);

  const startIndex = (page - 1) * photosPerPage;
  const currentImages = images.slice(
    startIndex,
    startIndex + photosPerPage
  );

  const handleDescriptionChange = (index, text) => {
    setDescriptions({ ...descriptions, [index]: text });
  };

  const nextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const prevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.topSpace}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
      </View>
      </View>

      <ScrollView>

        {/* TITLE */}
        <Text style={styles.title}>Photo Report</Text>

        {/* PAGE NAVIGATION */}
        <View style={styles.pageNav}>
          <TouchableOpacity onPress={prevPage}>
            <Ionicons name="chevron-back" size={28} />
          </TouchableOpacity>

          <Text style={styles.pageText}>Page {page}</Text>

          <TouchableOpacity onPress={nextPage}>
            <Ionicons name="chevron-forward" size={28} />
          </TouchableOpacity>
        </View>

        {/* IMAGE GRID */}
        <View style={styles.grid}>
          {currentImages.map((item, index) => (
            <View key={index} style={styles.imageBox}>
              <Image source={{ uri: item.uri }} style={styles.image} />

              <TextInput
                placeholder="Write description..."
                style={styles.input}
                multiline
                value={descriptions[startIndex + index] || ""}
                onChangeText={(text) =>
                  handleDescriptionChange(startIndex + index, text)
                }
              />
            </View>
          ))}
        </View>

        {/* EXPORT SECTION */}
        <View style={styles.exportContainer}>
          <Text style={styles.exportTitle}>Export Report</Text>

          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={exportType}
              onValueChange={(itemValue) =>
                setExportType(itemValue)
              }
            >
              <Picker.Item label="Select Option" value="" />
              <Picker.Item label="PDF" value="pdf" />
              <Picker.Item label="Word" value="word" />
            </Picker>
          </View>
        </View>

        {/* DOWNLOAD BUTTON */}
        {exportType !== "" && (
          <TouchableOpacity style={styles.downloadBtn}>
            <Text style={styles.downloadText}>Download</Text>
          </TouchableOpacity>
        )}

      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },

  topSpace: {
    marginTop: 30,
  },

  header: {
    height: 55,
    backgroundColor: "#2196F3",
    justifyContent: "center",
    paddingHorizontal: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 12,
  },

  pageNav: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  pageText: {
    marginHorizontal: 15,
    fontSize: 16,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },

  imageBox: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
    marginBottom: 12,
    elevation: 2,
  },

  image: {
    width: "100%",
    height: 120,
    borderRadius: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    marginTop: 8,
    padding: 6,
    fontSize: 12,
  },

  exportContainer: {
    backgroundColor: "#2196F3",
    margin: 12,
    borderRadius: 12,
    padding: 12,
  },

  exportTitle: {
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 8,
  },

  pickerWrapper: {
    backgroundColor: "#fff",
    borderRadius: 6,
  },

  downloadBtn: {
    backgroundColor: "#2196F3",
    marginHorizontal: 40,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 30,
  },

  downloadText: {
    color: "#fff",
    fontWeight: "bold",
  },
});