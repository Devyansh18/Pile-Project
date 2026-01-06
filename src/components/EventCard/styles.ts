import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 6,
    flexDirection: 'row',
    padding: 12,
    marginBottom: 12,
  },

  image: {
    width: 88,
    height: 88,
    borderRadius: 6,
  },

  content: {
    flex: 1,
    marginLeft: 12,
    rowGap: 4,
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#181A1F',
    flex: 1,
    marginRight: 8,
  },

  date: {
    fontSize: 12,
    fontWeight: '500',
    color: '#34A853',
  },

  location: {
    fontSize: 11,
    color: '#828282',
  },

  price: {
    fontSize: 13,
    color: '#000',
  },

  tags: {
    flexDirection: 'row',
    gap: 8,
  },

  tag: {
    backgroundColor: '#F5F7FC',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  tagText: {
    fontSize: 12,
  },

  actions: {
    flexDirection: 'row',
    gap: 12,
  },

  icon: {
    width: 20,
    height: 20,
  },
});
