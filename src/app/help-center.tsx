import ViewContainer from "@/components/atoms/ViewContainer";
import Collapsible from "@/components/ui/Collapsible";
import { categories, faqs } from "@/constants/helpCenter";
import { useAppSelector } from "@/redux/hooks";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const HelpCenter = () => {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const router = useRouter();
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  const backHandler = () => router.back();

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      searchText === "" ||
      t(faq.question).toLowerCase().includes(searchText.toLowerCase()) ||
      t(faq.answer).toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory =
      selectedCategory === null || faq.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCategoryPress = (id: string) => {
    setSelectedCategory(selectedCategory === id ? null : id);
  };

  const handleSearchChange = (text: string) => {
    setSearchText(text);
    setSelectedCategory(null);
  };

  return (
    <ViewContainer>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={backHandler}>
          <Ionicons name="chevron-back" size={28} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: themeColors.text }]}>
          {t("Help Center")}
        </Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View
          style={[
            styles.searchContainer,
            {
              backgroundColor: themeColors.card,
              borderColor: themeColors.borderColor,
            },
          ]}
        >
          <Ionicons name="search" size={20} color="#8E8E93" />
          <TextInput
            style={[styles.searchInput, { color: themeColors.text }]}
            placeholder={t("How can we help?")}
            placeholderTextColor="#8E8E93"
            value={searchText}
            onChangeText={handleSearchChange}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => handleSearchChange("")}>
              <Ionicons name="close-circle" size={18} color="#8E8E93" />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.sectionTitle}>{t("Categories")}</Text>
        <View style={styles.grid}>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryCard,
                  {
                    backgroundColor: themeColors.card,
                    borderColor: isSelected
                      ? cat.color
                      : themeColors.borderColor,
                  },
                ]}
                activeOpacity={0.7}
                onPress={() => handleCategoryPress(cat.id)}
              >
                <View
                  style={[
                    styles.iconContainer,
                    {
                      backgroundColor: isSelected ? cat.color : cat.bgColor,
                    },
                  ]}
                >
                  <Ionicons
                    name={cat.icon}
                    size={24}
                    color={isSelected ? "#FFFFFF" : cat.color}
                  />
                </View>
                <Text
                  style={[
                    styles.categoryTitle,
                    { color: isSelected ? cat.color : themeColors.text },
                  ]}
                >
                  {t(cat.title)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>{t("Popular Questions")}</Text>
        <View style={[styles.card, { backgroundColor: themeColors.card }]}>
          {filteredFaqs.length === 0 ? (
            <View style={styles.emptyFaq}>
              <Ionicons name="search-outline" size={32} color="#C7C7CC" />
              <Text style={styles.emptyFaqText}>{t("No results found.")}</Text>
            </View>
          ) : (
            filteredFaqs.map((faq, i) => {
              const isLast = i === filteredFaqs.length - 1;
              return (
                <View
                  key={i}
                  style={[
                    !isLast && styles.rowBorder,
                    { borderBottomColor: themeColors.borderColor },
                  ]}
                >
                  <Collapsible
                    header={(isOpen) => (
                      <Text
                        style={[
                          styles.faqText,
                          { color: isOpen ? "#007AFF" : themeColors.text },
                        ]}
                      >
                        {t(faq.question)}
                      </Text>
                    )}
                  >
                    <Text style={styles.faqAnswer}>{t(faq.answer)}</Text>
                  </Collapsible>
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </ViewContainer>
  );
};

export default HelpCenter;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  title: { fontSize: 20, fontWeight: "700" },
  backButton: { padding: 5, paddingLeft: 0 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#8E8E93",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  card: {
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 25,
    elevation: 2,
    shadowOpacity: 0.05,
  },
  rowBorder: { borderBottomWidth: 1 },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    marginBottom: 25,
    borderWidth: 1,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  categoryCard: {
    width: "48%",
    height: 130,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginBottom: 15,
    elevation: 2,
    shadowOpacity: 0.05,
    borderWidth: 2,
    borderColor: "transparent",
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  faqText: {
    fontSize: 15,
    fontWeight: "600",
    width: "90%",
  },
  faqAnswer: {
    fontSize: 14,
    color: "#8E8E93",
    lineHeight: 20,
    marginTop: 5,
    paddingBottom: 18,
  },
  emptyFaq: {
    alignItems: "center",
    paddingVertical: 30,
    gap: 10,
  },
  emptyFaqText: {
    fontSize: 15,
    color: "#8E8E93",
  },
});
