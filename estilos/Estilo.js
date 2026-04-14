import { StyleSheet } from 'react-native';

const Estilo = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#fff',
  },
  input: {
    width: '80%',
    height: 40,
    borderColor: '#007BFF',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 30,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  result: {
    fontSize: 20,
    marginTop: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  imagem: {
    width: 200,
    height: 200, 
    marginBottom: 20, 
  },
  historyItem: {
    backgroundColor: 'white', 
    padding: 15,
    borderRadius: 8,
    marginVertical: 8,
    width: '100%',
    borderWidth: 1,
    borderColor: '#007BFF',
  },

  historyText: {
    color: '#fff',
    fontSize: 16,
  },
  historyDate: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 5,
  },
  currencyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  currencyInput: {
    width: '48%', 
    height: 40,
    borderColor: '#007BFF',
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
  },


// DETALHES 

  scrollContainer: {
    padding: 20,
    paddingBottom: 80
  },
  description: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 24,
    marginBottom: 20,
    textAlign: 'justify'
  },
  section: {
    marginBottom: 25,
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    padding: 15
  },
  sectionTitle: {
    color: '#007BFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12
  },
  step: {
    color: '#fff',
    fontSize: 15,
    marginBottom: 8,
    marginLeft: 10
  },
  table: {
    borderWidth: 1,
    borderColor: '#007BFF',
    borderRadius: 8,
    overflow: 'hidden'
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#007BFF',
    paddingVertical: 10
  },
  headerText: {
    flex: 1,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    backgroundColor: '#2a2a2a',
    borderBottomWidth: 1,
    borderBottomColor: '#333'
  },
  code: {
    flex: 1,
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  currency: {
    flex: 2,
    color: '#fff',
    textAlign: 'center'
  },
  country: {
    flex: 2,
    color: '#fff',
    textAlign: 'center'
  }
});

export default Estilo;
