import React from 'react';
import { View, StatusBar, FlatList, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import EventCard from '../../components/EventCard';
// import styles from './styles';
import { RootState } from '../../redux/store';
import styles from './styles';

const Favourites = () => {
 const favourites = useSelector(
  (state: RootState) => state.favourites,
);


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {favourites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No favourite events yet </Text>
        </View>
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <EventCard
              id={item.id}
              title={item.title}
              date={item.date}
              location={item.location}
              price={item.price}
              image={item.image}
              tags={item.tags}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default Favourites;
