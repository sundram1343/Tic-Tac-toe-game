import { Pressable, StatusBar, StyleSheet, Text, View, FlatList } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Snackbar from 'react-native-snackbar'
import Icons from './components/icons'

const App = () => {
  const [isCross, setisCross] = useState(false)
  const [gameWinner, setgameWinner] = useState('')
  const [gameState, setgameState] = useState(new Array(9).fill('empty'))

  const reloadGame = () => {
    setisCross(false)
    setgameWinner('')
    setgameState(new Array(9).fill('empty'))
  }

  const checkIsWinner = (state) => {
    const winPatterns = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ]

    for (let pattern of winPatterns) {
      const [a,b,c] = pattern
      if (state[a] !== 'empty' && state[a] === state[b] && state[a] === state[c]) {
        setgameWinner(`${state[a]} won the game`)
        return
      }
    }

    if (!state.includes('empty')) {
      setgameWinner('Game Tied')
    }
  }

  const onChangeItem = (index) => {
    if (gameWinner) {
      Snackbar.show({
        text: gameWinner,
        backgroundColor: '#000',
        textColor: '#fff'
      })
      return
    }

    if (gameState[index] !== 'empty') {
      Snackbar.show({
        text: 'Position is filled',
        backgroundColor: '#ff0000',
        textColor: '#fff'
      })
      return
    }

    const newGameState = [...gameState]
    newGameState[index] = isCross ? 'cross' : 'circle'
    setgameState(newGameState)
    setisCross(!isCross)
    checkIsWinner(newGameState)
  }

  return (
    <SafeAreaView>
      <StatusBar />

      {gameWinner ? (
        <View style={[styles.playerInfo, styles.winnerInfo]}>
          <Text style={styles.winnerText}>{gameWinner}</Text>
        </View>
      ) : (
        <View style={[styles.playerInfo, isCross ? styles.playerX : styles.playerO]}>
          <Text style={styles.gameTurnText}>
            Player {isCross ? 'X' : 'O'}'s Turn
          </Text>
        </View>
      )}

      <FlatList
        numColumns={3}
        data={gameState}
        renderItem={({ item, index }) => (
          <Pressable style={styles.card} onPress={() => onChangeItem(index)}>
            <Icons name={item} />
          </Pressable>
        )}
      />

      <Pressable style={styles.gameBtn} onPress={reloadGame}>
        <Text style={styles.gameBtnText}>
          {gameWinner ? 'Start New Game' : 'Reload Game'}
        </Text>
      </Pressable>
    </SafeAreaView>
  )
}

export default App
const styles = StyleSheet.create({
  playerInfo:{
    height:56,
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:4,
    paddingVertical:8,
    marginVertical:12,
    marginHorizontal:14,
    shadowOffset:{
      width:1,
      height:1
    },
    shadowColor:'#333',
    shadowOpacity:0.2,
    shadowRadius:1.5
  },
  gameTurnText:{
    fontSize:20,
    color:'#ffffff',
    fontWeight:'600'
  },
  playerX:{
    backgroundColor:'#38cc77',
  },
  playerO:{
    backgroundColor:'#f7cd2e'
  },
  card:{
    height:100,
    width:'33.33%',
    alignItems:'center',
    justifyContent:'center',
    borderWidth:1,
    borderColor:'#333'
  },
  winnerText:{
    fontSize:20,
    color:'#ffffff',
    fontWeight:'600',
    textTransform:'capitalize',
  },
  gameBtn:{
    alignItems:'center',
    padding:10,
    borderRadius:8,
    marginHorizontal:36,
    backgroundColor:'#8d3daf',
  },
  gameBtnText:{
    fontSize:18,
    color:'#ffffff',
    fontWeight:'500'
  }
})
