import { registerRootComponent } from "expo";
import React, { useState } from "react";
import { Button, Modal, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
// Installed from the library's npm tarball, not from its source.
import { showToast, ToastRoot } from "react-native-feather-toast";

function Example() {
  const [modal, setModal] = useState(false);
  const [taps, setTaps] = useState(0);
  return (
    <SafeAreaProvider>
      <View style={styles.screen}>
        <SafeAreaView style={styles.screen}>
          <View style={styles.content}>
            <Text accessibilityRole="header" style={styles.heading}>Feather Toast</Text>
            <Button title="Show success" onPress={() => showToast({ title: "Changes saved", type: "success", duration: 8000 })} />
            <Button title="Show bottom warning" onPress={() => showToast({
              title: "Connection warning",
              description: "This longer description should wrap and remain inside the bottom safe area.",
              position: "bottom",
              type: "warning",
              duration: 8000,
            })} />
            <Button title="Show short info" onPress={() => showToast({ title: "Quick update", type: "info", duration: 1200 })} />
            <Button title="Open activity modal" onPress={() => setModal(true)} />
            <Button title="Tap behind toast" onPress={() => setTaps((n) => n + 1)} />
            <Text>Page taps: {taps}</Text>
          </View>
        </SafeAreaView>
        <ToastRoot />
      </View>
      <Modal visible={modal} onRequestClose={() => setModal(false)}>
        <SafeAreaProvider>
          <View style={styles.screen}>
            <SafeAreaView style={styles.screen}>
              <View style={styles.content}>
                <Text accessibilityRole="header" style={styles.heading}>New Activity</Text>
                <TextInput accessibilityLabel="Activity notes" placeholder="Activity notes" style={styles.input} />
                <Button title="Show modal error" onPress={() => showToast({
                  title: "Activity could not be saved",
                  type: "error",
                  position: "bottom",
                  duration: 8000,
                })} />
                <Button title="Close activity modal" onPress={() => setModal(false)} />
              </View>
            </SafeAreaView>
            <ToastRoot active={modal} />
          </View>
        </SafeAreaProvider>
      </Modal>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8fafc" },
  content: { flex: 1, maxWidth: 420, width: "100%", alignSelf: "center", padding: 20, paddingTop: 72, gap: 12 },
  heading: { color: "#0f172a", fontSize: 28, fontWeight: "700", marginBottom: 4 },
  input: { borderColor: "#64748b", borderWidth: 1, borderRadius: 8, padding: 12 },
});

registerRootComponent(Example);
