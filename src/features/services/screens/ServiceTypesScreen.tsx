import React, { useEffect } from "react";
import { FlatList, Text, View, Pressable } from "react-native";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchServiceTypes } from "../servicesSlice";
import Loader from "../../../ui/components/loader";
import ErrorState from "../../../ui/components/ErrorState";
import Card from "../../../ui/components/Card";


export function ServiceTypesScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { list, loadingList, error } = useAppSelector((s) => s.services);

  useEffect(() => {
    dispatch(fetchServiceTypes());
  }, [dispatch]);

  if (loadingList) return <Loader />;
  if (error) return <ErrorState message={error} onRetry={() => dispatch(fetchServiceTypes())} />;

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "900", marginBottom: 10 }}>Sélectionnez un service</Text>

      <FlatList
        data={list}
        keyExtractor={(it) => String(it.id)}
        renderItem={({ item }) => (
          <Pressable onPress={() => navigation.navigate("ServiceForm", { serviceId: item.id })}>
            <Card>
              <Text style={{ fontWeight: "900", fontSize: 16 }}>{item.name}</Text>
              {!!item.description && <Text style={{ marginTop: 6 }}>{item.description}</Text>}
            </Card>
          </Pressable>
        )}
      />
    </View>
  );
}

// HomeTab temporaire (dashboard à faire après)
export const HomeScreen = ServiceTypesScreen;
