import React from 'react'
import Icon from '@react-native-vector-icons/fontawesome6'

const Icons = ({ name }) => {
  switch (name) {
    case 'circle':
      return (
        <Icon
          name="circle"
          size={42}
          color="#F7CD2E"
          solid
        />
      )

    case 'cross':
      return (
        <Icon
          name="times"
          size={42}
          color="#38CC77"
        />
      )

    default:
      return (
        <Icon
          name="pen"
          size={32}
          color="#0D0D0D"
        />
      )
  }
}

export default Icons
