
import { useState } from "react";

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Modal,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";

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
    comment: "Dinner.",
    amount: "+$15.00",
    positive: true,
  },
];

export default function HomeScreen() {
  const router = useRouter();

  const [selectedTransaction, setSelectedTransaction] =
    useState<(typeof transactions)[number] | null>(null);

  const { username } = useLocalSearchParams<{ username?: string }>();

  const displayName = username?.trim() || "User";

  const handleAction = (action: string) => {
    if (action === "History") {
      router.push("/history");
      return;
    }

    alert(`${action} screen coming soon!`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFCE8" />

      {/* Top navigation */}
      <View style={styles.topBar}>
        <Pressable onPress={() => handleAction("Accounts")}>
          <Text style={styles.dollarDropdown}>$⌄</Text>
        </Pressable>

        <View style={styles.topIcons}>
          <Pressable onPress={() => handleAction("Messages")}>
            <Text style={styles.topIcon}>▤</Text>
          </Pressable>

          <Pressable onPress={() => handleAction("Notifications")}>
            <Text style={styles.topIcon}>♧</Text>
          </Pressable>

          <Pressable
            style={styles.profileCircle}
            onPress={() => handleAction("Profile")}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <Text style={styles.greeting}>Hi {displayName}!</Text>

        {/* Quick actions */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.actionRow}
        >
          {["Add Bill", "Split Bill", "Friends", "History"].map((action) => (
            <Pressable
              key={action}
              style={styles.actionButton}
              onPress={() => handleAction(action)}
            >
              <Text style={styles.actionText}>{action}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Monthly limit card */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.summaryRow}
        >
          <View style={styles.limitCard}>
            <View style={styles.cardDots}>
              <Pressable
                onPress={() => router.push("/monthly-limits")}
              >
                <Text style={styles.dots}>•••</Text>
              </Pressable>
            </View>

            <Text style={styles.cardTitle}>Monthly Limit:</Text>
            <Text style={styles.limitAmount}>$1,000</Text>

            <View style={styles.progressBackground}>
              <View style={styles.progressFill} />
            </View>

            <Text style={styles.remainingAmount}>/666.66</Text>
          </View>

          <View style={styles.extraCard}>
            <Text style={styles.cardTitle}>Total Owed:</Text>
            <Text style={styles.limitAmount}>$250</Text>
            <Text style={styles.remainingAmount}>
              Across all friends
            </Text>
          </View>
        </ScrollView>

        {/* History */}
        <View style={styles.historyHeader}>
          <Text style={styles.sectionTitle}>History</Text>

          <Pressable onPress={() => router.push("/history")}>
            <Text style={styles.viewAll}>View all</Text>
          </Pressable>
        </View>

        {transactions.map((transaction, index) => (
          <Pressable
            key={index}
            style={styles.transactionCard}
            onPress={() => setSelectedTransaction(transaction)}
          >
            <View style={styles.avatar} />

            <View style={styles.transactionInfo}>
              <Text style={styles.personName}>
                {transaction.name}
              </Text>

              <Text style={styles.date}>
                {transaction.date}
              </Text>

              <Text style={styles.comment}>
                {transaction.comment}
              </Text>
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

              {/* Three dots also open transaction details */}
              <Text style={styles.dots}>•••</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      {/* Transaction details popup */}
      <Modal
        visible={selectedTransaction !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedTransaction(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Pressable
              style={styles.closeButton}
              onPress={() => setSelectedTransaction(null)}
            >
              <Text style={styles.closeText}>×</Text>
            </Pressable>

            {selectedTransaction && (
              <>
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

                <View style={styles.modalCommentBox}>
                  <Text style={styles.modalCommentTitle}>
                    Comment
                  </Text>

                  <Text style={styles.modalComment}>
                    {selectedTransaction.comment}
                  </Text>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Bottom navigation */}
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
          onPress={() => handleAction("Payments")}
        >
          <Text style={styles.centerDollar}>$</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => handleAction("My Account")}
        >
          <Text style={styles.navIcon}>▣</Text>
          <Text style={styles.navLabel}>Me</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFCE8",
  },

  topBar: {
    height: 55,
    paddingHorizontal: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dollarDropdown: {
    fontSize: 25,
    fontWeight: "900",
    color: "#4C4135",
  },

  topIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },

  topIcon: {
    fontSize: 23,
    color: "#4C4135",
  },

  profileCircle: {
    width: 31,
    height: 31,
    borderRadius: 20,
    backgroundColor: "#FFDD04",
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 2,
    paddingBottom: 105,
  },

  greeting: {
    fontSize: 21,
    fontWeight: "900",
    color: "#4C4135",
    marginBottom: 12,
  },

  actionRow: {
    gap: 7,
    paddingBottom: 11,
  },

  actionButton: {
    borderWidth: 1,
    borderColor: "#8C8173",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 3,
  },

  actionText: {
    color: "#4C4135",
    fontSize: 12,
  },

  summaryRow: {
    gap: 12,
    paddingBottom: 18,
  },

  limitCard: {
    width: 194,
    height: 144,
    backgroundColor: "#FFFEF6",
    borderWidth: 1,
    borderColor: "#F4E2B9",
    borderRadius: 13,
    padding: 16,
  },

  extraCard: {
    width: 194,
    height: 144,
    backgroundColor: "#FFFEF6",
    borderWidth: 1,
    borderColor: "#F4E2B9",
    borderRadius: 13,
    padding: 16,
  },

  cardDots: {
    alignItems: "flex-end",
    marginTop: -5,
  },

  dots: {
    color: "#4C4135",
    fontSize: 12,
    letterSpacing: 1,
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: "600",
    color: "#4C4135",
    marginTop: 1,
  },

  limitAmount: {
    fontSize: 35,
    fontWeight: "900",
    color: "#4C4135",
    marginTop: 6,
  },

  progressBackground: {
    height: 13,
    backgroundColor: "#DADADA",
    borderRadius: 10,
    marginTop: 5,
    overflow: "hidden",
  },

  progressFill: {
    width: "67%",
    height: "100%",
    backgroundColor: "#FFDD04",
  },

  remainingAmount: {
    fontSize: 9,
    color: "#75833B",
    textAlign: "right",
    marginTop: 4,
  },

  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 7,
  },

  sectionTitle: {
    borderWidth: 1,
    borderColor: "#8C8173",
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 3,
    color: "#4C4135",
    fontSize: 12,
  },

  viewAll: {
    color: "#D95369",
    fontSize: 12,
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
    marginRight: 9,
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

  /* Transaction popup styles */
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

  bottomBar: {
    position: "absolute",
    bottom: 12,
    left: 24,
    right: 24,
    height: 49,
    borderRadius: 28,
    backgroundColor: "#FFDD04",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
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
