import React from 'react';
import { View, Text, StatusBar, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EventCard from '../../components/EventCard';
import styles from './styles';
import { useGetEventsQuery } from '../../redux/api/eventsApi';

const EVENTS_DATA = [
  {
    id: '1',
    title: 'ADICTO: Berlin Festival',
    date: '24.02.2022 - 26.02.2022',
    location: 'Berlin, Germany',
    price: '€30 - €100',
    image: require('../../assets/PlieIcon.png'),
    tags: [{ label: 'Workshop' }, { label: 'Bachata' }],
  },
  {
    id: '2',
    title: 'Bachata Open Level',
    date: '27.02.2022 | 8pm',
    location: 'Berlin, Germany',
    price: '€12',
    image: require('../../assets/PlieIcon.png'),
    tags: [{ label: 'Course' }, { label: 'Bachata' }],
  },
];

const Events = () => {
  const { data, isLoading } = useGetEventsQuery();
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      <View style={styles.header}>
        <Text style={styles.greeting}>Hello Renzo!</Text>
        <Text style={styles.subGreeting}>Are you ready to dance?</Text>
      </View>

      <FlatList
        data={EVENTS_DATA}
        keyExtractor={item => item.id}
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
    </SafeAreaView>
  );
};

export default Events;
