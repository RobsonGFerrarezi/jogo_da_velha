import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e272e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20, // CORRIGIDO
  },
  title: {
    fontSize: 40, // CORRIGIDO
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20, // CORRIGIDO
  },
  board: {
    borderWidth: 3, // Já estava correto
    borderColor: '#485460',
    borderRadius: 10, // Já estava correto
    backgroundColor: '#485460',
  },
  boardRow: {
    flexDirection: 'row',
  },
  square: {
    width: 100, // CORRIGIDO
    height: 100, // CORRIGIDO
    backgroundColor: '#1e272e',
    margin: 3, // CORRIGIDO
    borderRadius: 5, // Já estava correto
    alignItems: 'center',
    justifyContent: 'center',
  },
  squareText: {
    fontSize: 50, // CORRIGIDO
    fontWeight: 'bold',
  },
  status: {
    marginVertical: 20, // Já estava correto
    fontSize: 24, // CORRIGIDO
    color: '#ffffff',
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: '#3498db',
    paddingVertical: 15, // Já estava correto
    paddingHorizontal: 30, // Já estava correto
    borderRadius: 10, // Já estava correto
    marginTop: 10, // CORRIGIDO
  },
  resetButtonText: {
    color: '#ffffff',
    fontSize: 18, // CORRIGIDO
    fontWeight: 'bold',
  },
  choiceContainer: {
    flexDirection: 'row',
    marginTop: 20, // CORRIGIDO
  },
  choiceButton: {
    width: 100, // CORRIGIDO
    height: 100, // CORRIGIDO
    borderRadius: 10, // Já estava correto
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 15, // Já estava correto
  },
  choiceButtonText: {
    fontSize: 50, // CORRIGIDO
    fontWeight: 'bold',
    color: '#ffffff',
  },
});