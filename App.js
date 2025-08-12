import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Calculadora = () => {
  const [valorAtual, setValorAtual] = useState('0');
  const [operacao, setOperacao] = useState(null);
  const [valorAnterior, setValorAnterior] = useState(null);

  const limpar = () => {
    setValorAtual('0');
    setOperacao(null);
    setValorAnterior(null);
  };

  const adicionarNumero = (numero) => {
    if (valorAtual === '0') {
      setValorAtual(numero.toString());
    } else {
      setValorAtual(valorAtual + numero.toString());
    }
  };

  const escolherOperacao = (op) => {
    setValorAnterior(valorAtual);
    setValorAtual('0');
    setOperacao(op);
  };

  const calcular = () => {
    if (!valorAnterior || !operacao) return;

    const num1 = parseFloat(valorAnterior);
    const num2 = parseFloat(valorAtual);
    let resultado = 0;

    switch (operacao) {
      case '+':
        resultado = num1 + num2;
        break;
      case '-':
        resultado = num1 - num2;
        break;
      case '×':
        resultado = num1 * num2;
        break;
      case '÷':
        resultado = num1 / num2;
        break;
    }

    setValorAtual(resultado.toString());
    setOperacao(null);
    setValorAnterior(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.displayText}>{valorAtual}</Text>
      </View>

      <View style={styles.botoes}>
        <View style={styles.linha}>
          <TouchableOpacity style={styles.botao} onPress={limpar}>
            <Text style={styles.textoBotao}>C</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => escolherOperacao('÷')}>
            <Text style={styles.textoBotao}>÷</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.linha}>
          <TouchableOpacity style={styles.botao} onPress={() => adicionarNumero(7)}>
            <Text style={styles.textoBotao}>7</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => adicionarNumero(8)}>
            <Text style={styles.textoBotao}>8</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => adicionarNumero(9)}>
            <Text style={styles.textoBotao}>9</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => escolherOperacao('×')}>
            <Text style={styles.textoBotao}>×</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.linha}>
          <TouchableOpacity style={styles.botao} onPress={() => adicionarNumero(4)}>
            <Text style={styles.textoBotao}>4</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => adicionarNumero(5)}>
            <Text style={styles.textoBotao}>5</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => adicionarNumero(6)}>
            <Text style={styles.textoBotao}>6</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => escolherOperacao('-')}>
            <Text style={styles.textoBotao}>-</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.linha}>
          <TouchableOpacity style={styles.botao} onPress={() => adicionarNumero(1)}>
            <Text style={styles.textoBotao}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => adicionarNumero(2)}>
            <Text style={styles.textoBotao}>2</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => adicionarNumero(3)}>
            <Text style={styles.textoBotao}>3</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={() => escolherOperacao('+')}>
            <Text style={styles.textoBotao}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.linha}>
          <TouchableOpacity style={styles.botao} onPress={() => adicionarNumero(0)}>
            <Text style={styles.textoBotao}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botao} onPress={calcular}>
            <Text style={styles.textoBotao}>=</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDE7F6',
    justifyContent: 'center',
  },
  display: {
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'flex-end',
    marginBottom: 20,
    borderRadius: 10,
    marginHorizontal: 20,
  },
  displayText: {
    fontSize: 48,
    color: '#5E35B1',
  },
  botoes: {
    paddingHorizontal: 20,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  botao: {
    backgroundColor: '#D1C4E9',
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBotao: {
    fontSize: 24,
    color: '#5E35B1',
    fontWeight: 'bold',
  },
});

export default Calculadora;