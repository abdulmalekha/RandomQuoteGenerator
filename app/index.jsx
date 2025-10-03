import NetInfo from "@react-native-community/netinfo";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { data } from "../data/quotes";
import useQuotes from "../hooks/useQuotes";
import NewQuoteButton from "./components/NewQuoteButton";
import QuoteCard from "./components/QuoteCard";

export default function Index() {
  const { quotes, loading } = useQuotes();
  const [quote, setQuote] = useState(null);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected);
    });

    return () => unsubscribe();
  }, []);

  const getOfflineRandomQuote = () => {
    if (data.length > 0) {
      const randomIndex = Math.floor(Math.random() * data.length);
      setQuote(data[randomIndex]);
    }
  };

  const getRandomQuote = () => {
    if (quotes.length > 0) {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      setQuote(quotes[randomIndex]);
    }
  };

  useEffect(() => {
    if (!loading) {
      if (isConnected && quotes.length > 0) {
        getRandomQuote();
      } else {
        getOfflineRandomQuote();
      }
    }
  }, [loading, quotes, isConnected]);

  if (loading && isConnected) {
    return (
      <View style={styles.loadingContainer}>
        <Text
          style={[styles.offlineMessage, { width: "80%", marginBottom: 20 }]}
        >
          Connecting to the serve, Check your network connection
        </Text>
        <ActivityIndicator size="large" color="#4a90e2" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      {quote && <QuoteCard quote={quote} />}

      {!isConnected ? (
        <NewQuoteButton title={"New Online Quote"} onPress={getRandomQuote} />
      ) : (
        <>
          <NewQuoteButton
            title={"New Offline Quote"}
            onPress={getOfflineRandomQuote}
          />
          <Text style={styles.offlineMessage}>
            ✨ You are offline. But wisdom never leaves you — enjoy these
            offline quotes ✨
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  offlineMessage: {
    fontWeight: "600",
    fontSize: 16,
    marginTop: 20,
    textAlign: "center",
    color: "#e74c3c",
    opacity: 0.9,
    backgroundColor: "#ffe6e6",
    padding: 10,
    borderRadius: 12,
  },
});
