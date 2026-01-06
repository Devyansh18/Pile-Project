import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import styles from './styles';
import { toggleFavourite } from '../../redux/slices/favouritesSlice';
import { RootState } from '../../redux/store';

type Tag = {
  label: string;
};

type Props = {
  id: string;
  title: string;
  date: string;
  location: string;
  price: string;
  tags: Tag[];
  image: any;
};

const EventCard: React.FC<Props> = ({
  id,
  title,
  date,
  location,
  price,
  tags,
  image,
}) => {
  const dispatch = useDispatch();

  const favourites = useSelector((state: RootState) => state.favourites);

  const isFavourite = favourites.some(item => item.id === id);

  const onFavouritePress = () => {
    dispatch(
      toggleFavourite({
        id,
        title,
        date,
        location,
        price,
        tags,
        image,
      }),
    );
  };

  return (
    <View style={styles.card}>
      <Image source={image} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.rowBetween}>
          <Text style={styles.title}>{title}</Text>
          <Image
            source={require('../../assets/arrow-right.png')}
            style={styles.icon}
          />
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.date}>{date}</Text>
          <Text style={styles.location}>{location}</Text>
        </View>

        <Text style={styles.price}>{price}</Text>

        <View style={styles.rowBetween}>
          <View style={styles.tags}>
            {tags.map((item, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{item.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.actions}>
            <TouchableOpacity>
              <Image
                source={require('../../assets/share.png')}
                style={styles.icon}
              />
            </TouchableOpacity>

            <TouchableOpacity onPress={onFavouritePress}>
              <Image
                source={
                  !isFavourite
                    ? require('../../assets/heartUnfilled.png')
                    : require('../../assets/heart_outline.png')
                }
                style={styles.icon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default EventCard;
