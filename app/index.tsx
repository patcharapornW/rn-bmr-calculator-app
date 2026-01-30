import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View, SafeAreaView } from "react-native";
import { useFonts, Kanit_700Bold } from '@expo-google-fonts/kanit';

export default function Index() {
  const router = useRouter();

  // โหลดฟอนต์ Kanit
  let [fontsLoaded] = useFonts({
    Kanit_700Bold,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/bmr");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!fontsLoaded) {
    return null; // หรือใส่ตัวโหลดรอระหว่างฟอนต์ยังไม่มา
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* ส่วนของวงแหวนซ้อนกัน */}
      <View style={styles.ring3}>
        <View style={styles.ring2}>
          <View style={styles.ring1}>
            <Image
              source={require("@/assets/images/bmrlogo.png")}
              style={styles.imgLogo}
            />
          </View>
        </View>
      </View>

      {/* ส่วนของชื่อแอป */}
      <Text style={styles.appName}>BMR Calculatore</Text>

      {/* ส่วนของ Loading Indicator */}
      <ActivityIndicator 
        size="large" 
        color="#ffffff" 
        style={{ marginTop: 20, opacity: 0.6 }} 
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffb6c1", // สีชมพูพื้นหลังตามรูป
    alignItems: "center",
    justifyContent: "center",
  },
  ring3: {
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "rgba(255, 255, 255, 0.2)", // วงนอกสุดจางๆ
    alignItems: "center",
    justifyContent: "center",
  },
  ring2: {
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "rgba(255, 255, 255, 0.3)", // วงกลาง
    alignItems: "center",
    justifyContent: "center",
  },
  ring1: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255, 255, 255, 0.5)", // วงในสุดที่รองรับรูป
    alignItems: "center",
    justifyContent: "center",
    overflow: 'hidden',
  },
  imgLogo: {
    width: 160,
    height: 160,
    borderRadius: 80,
  },
  appName: {
    fontSize: 32,
    color: "#ff1493", // สีชมพูเข้ม (Deep Pink)
    marginTop: 40,
    fontFamily: "Kanit_700Bold",
    textShadowColor: 'rgba(0, 0, 0, 0.1)', // เงาบางๆ ให้เหมือนในรูป
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
});