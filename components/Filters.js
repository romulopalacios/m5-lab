import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import React from 'react';

const Filters = ({ onChange, selections, sections }) => {
  return (
    <View style={styles.filtersContainer}>
      {sections.map((section, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => {
            onChange(index);
          }}
          style={[
            styles.filterButton,
            selections[index] && styles.filterButtonActive,
            index !== sections.length - 1 && styles.filterButtonBorder
          ]}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.filterText,
            selections[index] && styles.filterTextActive
          ]}>
            {section}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  filtersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#3E524B',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  filterButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    backgroundColor: '#3E524B',
  },
  filterButtonActive: {
    backgroundColor: '#F4CE14',
  },
  filterButtonBorder: {
    borderRightWidth: 1,
    borderRightColor: '#495E57',
  },
  filterText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  filterTextActive: {
    color: '#333333',
    fontWeight: 'bold',
  },
});

export default Filters;
