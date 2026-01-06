import {
  MdApartment,
  MdHome,
  MdDirectionsCar,
  MdTwoWheeler,
  MdDevices,
  MdOutlineCategory
} from 'react-icons/md';

const categoryIconMap = {
  MdApartment,
  MdHome,
  MdDirectionsCar,
  MdTwoWheeler,
  MdDevices,
  MdOutlineCategory
};

export const getCategoryIcon = (iconName) => categoryIconMap[iconName] || MdOutlineCategory;
export const DefaultCategoryIcon = MdOutlineCategory;

