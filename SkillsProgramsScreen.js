// src/utils/contactActions.js
import { Linking, Alert, Platform } from "react-native";
import { academyInfo } from "../data/academy";

export function callAcademy() {
  Linking.openURL(`tel:${academyInfo.phone}`).catch(() =>
    Alert.alert("Unable to place call", `Please dial ${academyInfo.phoneDisplay} directly.`)
  );
}

export function whatsappAcademy(message = "Hi, I'd like to know more about EduSkills Academy.") {
  const url = `https://wa.me/${academyInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
  Linking.openURL(url).catch(() =>
    Alert.alert("WhatsApp not available", "Please make sure WhatsApp is installed on your device.")
  );
}

export function emailAcademy() {
  Linking.openURL(`mailto:${academyInfo.email}`).catch(() =>
    Alert.alert("Unable to open email", `Please email us at ${academyInfo.email}`)
  );
}

export function openInMaps() {
  const query = encodeURIComponent(academyInfo.mapsQuery);
  const url = Platform.select({
    ios: `maps:0,0?q=${query}`,
    android: `geo:0,0?q=${query}`,
    default: `https://www.google.com/maps/search/?api=1&query=${query}`,
  });
  Linking.openURL(url).catch(() => {
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
  });
}
