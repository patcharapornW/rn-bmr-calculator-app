import React, { useState } from "react";
import {
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useWindowDimensions,
  View,
} from "react-native";

export default function Bmr() {
  const { width, height } = useWindowDimensions();

  // scale ตามขนาดจอ
  const scale = width / 375;
  const dynamicFontSize = (size: number) => size * scale;

  const [gender, setGender] = useState<"male" | "female">("male");
  const [weight, setWeight] = useState("");
  const [heightVal, setHeightVal] = useState("");
  const [age, setAge] = useState("");
  const [bmrResult, setBmrResult] = useState("0");

  const handleCalculate = () => {
    Keyboard.dismiss();

    if (!weight || !heightVal || !age) {
      Alert.alert("คำเตือน", "กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const w = parseFloat(weight);
    const h = parseFloat(heightVal);
    const a = parseFloat(age);

    const bmr =
      gender === "male"
        ? 66 + 13.7 * w + 5 * h - 6.8 * a
        : 655 + 9.6 * w + 1.8 * h - 4.7 * a;

    setBmrResult(bmr.toFixed(0));
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          horizontal={false} // 🔒 ล็อกแนวตั้ง
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={styles.container}
        >
          {/* Header */}
          <View style={[styles.header, { height: height * 0.25 }]}>
            <Image
              source={require("../assets/images/bmrlogo.png")}
              style={styles.headerBg}
              resizeMode="cover"
            />
            <View style={styles.headerTextWrap}>
              <Text
                style={[styles.TitleName, { fontSize: dynamicFontSize(32) }]}
              >
                BMR Calculator
              </Text>
              <Text
                style={[styles.TitleText, { fontSize: dynamicFontSize(14) }]}
              >
                อัตราการเผาผลาญพลังงานพื้นฐาน
              </Text>
            </View>
          </View>

          {/* Content */}
          <View style={styles.content}>
            <Text style={styles.label}>เพศ (Gender)</Text>

            <View style={styles.genderGroup}>
              <TouchableOpacity
                style={[
                  styles.genderCard,
                  gender === "male" && styles.genderActive,
                ]}
                onPress={() => setGender("male")}
              >
                <Image
                  source={require("../assets/images/man.png")}
                  style={styles.icon}
                />
                <Text
                  style={[
                    styles.genderText,
                    gender === "male" && styles.genderTextActive,
                  ]}
                >
                  ชาย
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.genderCard,
                  gender === "female" && styles.genderActive,
                ]}
                onPress={() => setGender("female")}
              >
                <Image
                  source={require("../assets/images/woman.png")}
                  style={styles.icon}
                />
                <Text
                  style={[
                    styles.genderText,
                    gender === "female" && styles.genderTextActive,
                  ]}
                >
                  หญิง
                </Text>
              </TouchableOpacity>
            </View>

            {/* Inputs */}
            <View style={styles.row}>
              <View style={styles.inputWrap}>
                <Text style={styles.label}>น้ำหนัก (kg)</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  placeholder="เช่น 60"
                  value={weight}
                  onChangeText={setWeight}
                />
              </View>

              <View style={styles.inputWrap}>
                <Text style={styles.label}>ส่วนสูง (cm)</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  placeholder="เช่น 170"
                  value={heightVal}
                  onChangeText={setHeightVal}
                />
              </View>
            </View>

            <Text style={styles.label}>อายุ (ปี)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="เช่น 25"
              value={age}
              onChangeText={setAge}
            />

            <TouchableOpacity style={styles.btnCal} onPress={handleCalculate}>
              <Text style={[styles.btnText, { fontSize: dynamicFontSize(18) }]}>
                คำนวณหาค่า BMR
              </Text>
            </TouchableOpacity>

            {/* Result */}
            <View style={styles.resultCard}>
              <Text style={styles.resTitle}>BMR ของคุณคือ</Text>
              <Text
                style={[styles.resValue, { fontSize: dynamicFontSize(48) }]}
              >
                {bmrResult}
              </Text>
              <Text style={styles.resUnit}>แคลอรี่ / วัน</Text>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    width: "100%",
  },
  headerBg: {
    width: "100%",
    height: "100%",
  },
  headerTextWrap: {
    position: "absolute",
    bottom: 20,
    left: 20,
  },
  TitleName: {
    fontFamily: "Kanit_700Bold",
    color: "#fff",
  },
  TitleText: {
    fontFamily: "Kanit_400Regular",
    color: "#fff",
  },
  content: {
    marginTop: 10,
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  label: {
    fontFamily: "Kanit_700Bold",
    marginTop: 15,
    marginBottom: 8,
    color: "#000000ff",
  },
  genderGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  genderCard: {
    width: "48%",
    backgroundColor: "#fff",
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#eee",
    shadowColor: "#424242ff",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 5 },
  },
  genderActive: {
    borderColor: "#ff6cb9",
    backgroundColor: "#fff5f9",
    borderWidth: 2,
  },
  icon: {
    width: 50,
    height: 50,
    marginBottom: 8,
  },
  genderText: {
    fontFamily: "Kanit_700Bold",
    color: "#090909ff",
  },
  genderTextActive: {
    color: "#ff6cb9",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  inputWrap: {
    width: "48%",
  },
  input: {
    backgroundColor: "#fff",
    color: "#a7a4a4ff",
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontFamily: "Kanit_400Regular",
    borderWidth: 1,
    borderColor: "#eee",
    shadowColor: "#424242ff",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 5 },
  },
  btnCal: {
    backgroundColor: "#ff6cb9",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
    marginBottom: 10,
  },
  btnText: {
    color: "#fff",
    fontFamily: "Kanit_500Medium",
  },
  resultCard: {
    backgroundColor: "#fff",
    marginTop: 20,
    padding: 20,
    borderRadius: 25,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  resTitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 16,
  },
  resValue: {
    fontFamily: "Kanit_700Bold",
    color: "#ff6cb9",
  },
  resUnit: {
    fontFamily: "Kanit_400Regular",
    color: "#717070ff",
  },
});
