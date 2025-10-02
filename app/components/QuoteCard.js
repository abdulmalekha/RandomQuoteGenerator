import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function QuoteCard({ quote }) {
  return (
    <View style={styles.card}>
      <Text style={styles.quoteText}>“{quote.text}”</Text>
      <Text style={styles.authorText}>— {quote.author || "Unknown"} </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fdfdfd",
    padding: 25,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 40,
    width: "100%",
  },
  quoteText: {
    fontSize: 22,
    fontStyle: "italic",
    textAlign: "center",
    color: "#222",
    marginBottom: 15,
    lineHeight: 28,
  },
  authorText: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    color: "#666",
  },
});
