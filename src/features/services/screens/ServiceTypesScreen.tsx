import React, { useEffect } from "react";
import { FlatList, Text, View, Pressable, StyleSheet } from "react-native";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchServiceTypes } from "../servicesSlice";
import Loader from "../../../ui/components/loader";
import ErrorState from "../../../ui/components/ErrorState";
import Card from "../../../ui/components/Card";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";

export function ServiceTypesScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { list, loadingList, error } = useAppSelector((s) => s.services);

  useEffect(() => {
    dispatch(fetchServiceTypes());
  }, [dispatch]);

  if (loadingList) return <Loader label="Chargement des services..." />;
  if (error)       return <ErrorState message={error} onRetry={() => dispatch(fetchServiceTypes())} />;

  return (
    <View style={{ flex: 1, padding: spacing.md }}>
      <Text style={styles.subtitle}>Choisissez le service pour lequel vous souhaitez créer une demande</Text>

      <FlatList
        data={list}
        keyExtractor={(it) => String(it.id)}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", color: colors.textMuted, marginTop: 40 }}>
            Aucun service disponible.
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable onPress={() => navigation.navigate("ServiceForm", { serviceId: item.id })}>
            <Card>
              <Text style={{ fontWeight: "900", fontSize: 16, color: colors.navy }}>{item.name}</Text>
              {!!item.description && (
                <Text style={{ marginTop: 4, color: colors.textMuted }}>{item.description}</Text>
              )}
            </Card>
          </Pressable>
        )}
      />
    </View>
  );
}

export default ServiceTypesScreen;

const styles = StyleSheet.create({
  subtitle: { color: colors.textMuted, marginBottom: spacing.md, fontSize: 13 },
});
