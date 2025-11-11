export const ADD_ITEM = 'ADD_ITEM';
export const REMOVE_ITEM = 'REMOVE_ITEM';

export const addItem = (itemType, item) => ({
  type: ADD_ITEM,
  payload: { itemType, item },
});

export const removeItem = (itemType, itemId) => ({
  type: REMOVE_ITEM,
  payload: { itemType, itemId },
});
