
import { useState } from "react";

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  Modal,
} from "react-native";
import { useRouter } from "expo-router";

const transactions = [
  {
    name: "Firstname Lastname",
    date: "MM/DD/YYYY",
    comment: "Dinner at our favorite restaurant.",
    amount: "-$20.00",
    positive: false,
  },
  {
    name: "Firstname Lastname",
    date: "MM/DD/YYYY",
    comment: "Paid me back for lunch.",
    amount: "+$20.00",
    positive: true,
  },
  {
    name: "Firstname Lastname",
    date: "MM/DD/YYYY",
    comment: "Movie tickets.",
    amount: "-$20.00",
    positive: false,
  },
  {
    name: "Firstname Lastname",
    date: "MM/DD/YYYY",
    comment: "Groceries.",
    amount: "-$20.00",
    positive: false,
  },
  {
    name: "Firstname Lastname",
    date: "MM/DD/YYYY",
    comment: "Split the bill.",
    amount: "+$20.00",
    positive: true,
  },
  {
    name: "Firstname Lastname",
    date: "MM/DD/YYYY",
    comment: "Coffee.",
    amount: "-$20.00",
    positive: false,
  },
  {
    name: "Firstname Lastname",
    date: "MM/DD/YYYY",
    comment: "Shopping.",
    amount: "-$20.00",
    positive: false,
  },
  {
    name: "Firstname Lastname",
    date: "MM/DD/YYYY",
    comment: "Dinner.",
    amount: "+$15.00",
    positive: true,
  },
  {
    name: "Firstname Lastname",
    date: "MM/DD/YYYY",
    comment: "Snacks.",
    amount: "-$10.00",
    positive: false,
  },
];

export default function HistoryScreen() {
  const router = useRouter();

  const [selectedTransaction, setSelectedTransaction] =
   useState<(typeof transactions)[number] | null>(null);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFCE8" />

      <View style={styles.topBar}>
        <Pressable onPress={() => router.push("/home")}>
          <Text style={styles.dollarDropdown}>$⌄</Text>
        </Pressable>
        <View style={styles.profileCircle} />
      </View>

      <View style={styles.headingContainer}>
        <Text style={styles.heading}>History</Text>
      </View>

      <View pointerEvents="none" style={styles.decorations}>
        <View style={styles.yellowShape} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {transactions.map((transaction, index) => (
          <Pressable
            key={index}
            style={styles.transactionCard}
            onPress={() =>setSelectedTransaction(transaction)}
          >
            <View style={styles.avatar} />

            <View style={styles.transactionInfo}>
              <Text style={styles.personName}>{transaction.name}</Text>
              <Text style={styles.date}>{transaction.date}</Text>
              <Text style={styles.comment}>{transaction.comment}</Text>
            </View>

            <View style={styles.transactionRight}>
              <Text
                style={[
                  styles.amount,
                  transaction.positive
                    ? styles.positiveAmount
                    : styles.negativeAmount,
                ]}
              >
                {transaction.amount}
              </Text>
              <Text style={styles.dots}>•••</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      
      <Modal
        visible={selectedTransaction !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedTransaction(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>

            {/* Close button */}
            <Pressable
              style={styles.closeButton}
              onPress={() => setSelectedTransaction(null)}
            >
              <Text style={styles.closeText}>×</Text>
            </Pressable>

            {selectedTransaction && (
              <>
                {/* Transaction amount */}
                <Text
                  style={[
                    styles.modalAmount,
                    selectedTransaction.positive
                      ? styles.positiveAmount
                      : styles.negativeAmount,
                  ]}
                >
                  {selectedTransaction.amount}
                </Text>

                {/* Friend information */}
                <View style={styles.modalPerson}>
                  <View style={styles.modalAvatar} />

                  <View style={styles.modalPersonInfo}>
                    <Text style={styles.modalName}>
                      {selectedTransaction.name}
                    </Text>

                    <Text style={styles.modalDate}>
                      {selectedTransaction.date}
                    </Text>
                  </View>
                </View>

                {/* Comment */}
                <View style={styles.modalCommentBox}>
                  <Text style={styles.modalCommentTitle}>Comment</Text>

                  <Text style={styles.modalComment}>
                    {selectedTransaction.comment}
                  </Text>
                </View>
              </>
            )}

          </View>
        </View>
      </Modal>


      <View style={styles.bottomBar}>
        <Pressable
          style={styles.navItem}
          onPress={() => router.replace("/home")}
        >
          <Text style={styles.navIcon}>⌂</Text>
          <Text style={styles.navLabel}>Home</Text>
        </Pressable>

        <Pressable
          style={styles.centerNav}
          onPress={() => alert("Payments screen coming soon!")}
        >
          <Text style={styles.centerDollar}>$</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => alert("Profile screen coming soon!")}
        >
          <Text style={styles.navIcon}>▣</Text>
          <Text style={styles.navLabel}>Me</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(118, 85, 0, 0.30)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  modalCard: {
    width: "85%",
    maxWidth: 320,
    minHeight: 255,
    backgroundColor: "#FFFEF6",
    borderRadius: 13,
    padding: 14,
    paddingTop: 32,
  },

  closeButton: {
    position: "absolute",
    top: 5,
    right: 9,
    zIndex: 2,
    paddingHorizontal: 5,
  },

  closeText: {
    fontSize: 22,
    color: "#4C4135",
  },

  modalAmount: {
    fontSize: 22,
    textAlign: "right",
    marginBottom: 8,
  },

  modalPerson: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  modalAvatar: {
    width: 49,
    height: 49,
    borderRadius: 30,
    backgroundColor: "#DADADA",
    marginRight: 10,
  },

  modalPersonInfo: {
    flex: 1,
  },

  modalName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4C4135",
  },

  modalDate: {
    fontSize: 10,
    fontStyle: "italic",
    color: "#4C4135",
    marginTop: 3,
  },

  modalCommentBox: {
    flex: 1,
    minHeight: 135,
    backgroundColor: "#FFF0A0",
    borderRadius: 8,
    padding: 10,
  },

  modalCommentTitle: {
    fontSize: 11,
    color: "#4C4135",
  },

  modalComment: {
    fontSize: 12,
    color: "#4C4135",
    marginTop: 8,
  },


  safeArea: {
    flex: 1,
    backgroundColor: "#FFFCE8",
  },
  topBar: {
    height: 55,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dollarDropdown: {
    fontSize: 25,
    fontWeight: "900",
    color: "#4C4135",
  },
  profileCircle: {
    width: 31,
    height: 31,
    borderRadius: 20,
    backgroundColor: "#FFDD04",
  },
  headingContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 8,
  },
  heading: {
    fontSize: 29,
    fontWeight: "900",
    color: "#4C4135",
  },
  decorations: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  yellowShape: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#FFDD04",
    right: -100,
    top: 85,
  },
  scroll: {
    flex: 1,
    zIndex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  transactionCard: {
    minHeight: 62,
    backgroundColor: "#FFFEF6",
    borderWidth: 1,
    borderColor: "#F4E2B9",
    borderRadius: 13,
    marginBottom: 5,
    paddingHorizontal: 5,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 25,
    backgroundColor: "#DADADA",
    marginRight: 7,
  },
  transactionInfo: {
    flex: 1,
  },
  personName: {
    fontSize: 11,
    fontWeight: "700",
    color: "#4C4135",
  },
  date: {
    fontSize: 9,
    fontStyle: "italic",
    color: "#4C4135",
    marginTop: 2,
  },
  comment: {
    fontSize: 9,
    color: "#4C4135",
    marginTop: 4,
  },
  transactionRight: {
    height: 43,
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingRight: 5,
  },
  amount: {
    fontSize: 11,
  },
  positiveAmount: {
    color: "#75833B",
  },
  negativeAmount: {
    color: "#D95369",
  },
  dots: {
    fontSize: 11,
    color: "#4C4135",
    letterSpacing: 1,
  },
  bottomBar: {
    position: "absolute",
    bottom: 12,
    left: 32,
    right: 32,
    height: 49,
    borderRadius: 28,
    backgroundColor: "#FFDD04",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    zIndex: 2,
  },
  navItem: {
    width: 55,
    alignItems: "center",
    justifyContent: "center",
  },
  navIcon: {
    fontSize: 23,
    color: "#4C4135",
    lineHeight: 25,
  },
  navLabel: {
    fontSize: 9,
    color: "#4C4135",
  },
  centerNav: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  centerDollar: {
    fontSize: 29,
    fontWeight: "900",
    color: "#4C4135",
  },
});
