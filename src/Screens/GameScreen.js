// Importa as bibliotecas e componentes necessários do React e React Native.
import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StatusBar } from 'react-native';
// Importa os estilos de um arquivo separado para manter o código organizado.
import { styles } from '../styles/style';
// Importa o componente para cada "quadradinho" do tabuleiro.
import Square from '../components/Square';

// Define o componente principal da tela do jogo.
export default function GameScreen() {
  // --- ESTADOS DO COMPONENTE ---
  // useState é usado para guardar informações que mudam durante o jogo.

  // Guarda o estado do tabuleiro: um array com 9 posições, uma para cada quadrado.
  // Inicia com todos os valores nulos (vazios).
  const [squares, setSquares] = useState(Array(9).fill(null));

  // Guarda quem é o jogador da vez ('X' ou 'O'). Inicia como nulo.
  const [currentPlayer, setCurrentPlayer] = useState(null);

  // Guarda o resultado do jogo (quem venceu ou se deu 'Velha').
  const [winner, setWinner] = useState(null);

  // Controla qual tela mostrar: a de início ou a do jogo em si.
  const [gameStarted, setGameStarted] = useState(false);


  // --- FUNÇÕES DO JOGO ---

  // Função chamada quando um jogador clica em um quadrado.
  const handlePress = (index) => {
    // Se o quadrado já estiver preenchido (squares[index] não é nulo) ou se já houver um vencedor,
    // a função para aqui e não faz nada.
    if (squares[index] || winner) {
      return;
    }
    // Cria uma cópia do array 'squares' para poder modificá-lo.
    const newSquares = squares.slice();
    // Marca a posição clicada com o símbolo do jogador atual ('X' ou 'O').
    newSquares[index] = currentPlayer;
    // Atualiza o estado do tabuleiro com a nova jogada.
    setSquares(newSquares);
    // Alterna o jogador: se era 'X', vira 'O', e vice-versa.
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
  };

  // Função que verifica se há um vencedor a cada jogada.
  const calculateWinner = (currentSquares) => {
    // 'lines' contém todas as combinações possíveis para vencer.
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
      [0, 4, 8], [2, 4, 6],             // Diagonais
    ];
    // Loop que passa por cada combinação de vitória.
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      // Se a posição 'a' não está vazia e é igual a 'b' e 'c', então temos um vencedor.
      if (currentSquares[a] && currentSquares[a] === currentSquares[b] && currentSquares[a] === currentSquares[c]) {
        return currentSquares[a]; // Retorna 'X' ou 'O'.
      }
    }
    // Se o loop terminar e ninguém tiver ganhado, verifica se deu empate (velha).
    // O método 'every' checa se TODOS os quadrados não são nulos.
    if (currentSquares.every((square) => square !== null)) {
      return 'Velha'; // Retorna 'Velha' se empatou.
    }
    // Se o jogo ainda não acabou, retorna nulo.
    return null;
  };

  // useEffect é um "gatilho" que executa uma função sempre que uma de suas dependências (aqui, 'squares') muda.
  useEffect(() => {
    // Toda vez que o tabuleiro ('squares') for atualizado, esta função roda.
    const winnerResult = calculateWinner(squares);
    // Se a função 'calculateWinner' encontrar um vencedor ou empate,
    if (winnerResult) {
      // o estado 'winner' é atualizado com o resultado.
      setWinner(winnerResult);
    }
  }, [squares]); // A dependência é 'squares'.

  // Função para zerar tudo e reiniciar o jogo.
  const resetGame = () => {
    setSquares(Array(9).fill(null)); // Limpa o tabuleiro.
    setCurrentPlayer(null);          // Limpa o jogador atual.
    setWinner(null);                 // Limpa o vencedor.
    setGameStarted(false);           // Volta para a tela inicial.
  };

  // Função chamada quando o usuário escolhe 'X' ou 'O' para começar.
  const startGame = (player) => {
    setCurrentPlayer(player); // Define quem começa.
    setGameStarted(true);     // Muda para a tela do jogo.
  };

  // Função auxiliar para criar cada componente 'Square' do tabuleiro.
  const renderSquare = (i) => {
    return <Square value={squares[i]} onPress={() => handlePress(i)} />;
  };

  // --- LÓGICA DE EXIBIÇÃO ---

  // Define a mensagem de status a ser exibida.
  let status;
  if (winner) {
    // Se houver um vencedor, mostra a mensagem de vitória ou de velha.
    status = winner === 'Velha' ? 'DEU VELHA!' : `Vitória de: ${winner}`;
  } else if (gameStarted) {
    // Se o jogo estiver rolando, mostra de quem é a vez.
    status = `É a vez de: ${currentPlayer}`;
  }

  // Se o jogo ainda NÃO começou, mostra a tela para escolher o jogador.
  if (!gameStarted) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.title}>Jogo da Velha</Text>
        <Text style={styles.status}>Escolha seu jogador:</Text>
        <View style={styles.choiceContainer}>
          <TouchableOpacity style={[styles.choiceButton, { backgroundColor: '#3498db' }]} onPress={() => startGame('X')}>
            <Text style={styles.choiceButtonText}>X</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.choiceButton, { backgroundColor: '#e74c3c' }]} onPress={() => startGame('O')}>
            <Text style={styles.choiceButtonText}>O</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Se o jogo JÁ começou, mostra a tela principal com o tabuleiro.
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>Jogo da Velha</Text>
      {/* O tabuleiro é montado aqui com 3 linhas (View) e 3 quadrados (renderSquare) em cada. */}
      <View style={styles.board}>
        <View style={styles.boardRow}>
          {renderSquare(0)}{renderSquare(1)}{renderSquare(2)}
        </View>
        <View style={styles.boardRow}>
          {renderSquare(3)}{renderSquare(4)}{renderSquare(5)}
        </View>
        <View style={styles.boardRow}>
          {renderSquare(6)}{renderSquare(7)}{renderSquare(8)}
        </View>
      </View>
      {/* Exibe a mensagem de status (vez do jogador, vencedor, etc.). */}
      <Text style={styles.status}>{status}</Text>
      {/* Botão que, ao ser clicado, chama a função para reiniciar o jogo. */}
      <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
        <Text style={styles.resetButtonText}>Reiniciar Jogo</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
