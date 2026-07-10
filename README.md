# Calculadora de IMC
<img width="1365" height="597" alt="image" src="https://github.com/user-attachments/assets/1320fce5-b11d-4078-aae5-7d991a935fb5">

## Tecnologias utilizadas
<img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white"><img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white"><img src="https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E"><img src="https://img.shields.io/badge/GIT-E44C30?style=for-the-badge&logo=git&logoColor=white">

## Funcionalidade
Este projeto calcula seu **IMC** ao receber seu **peso(kg)** e sua **altura(m)** através de um formulário HTML. Ele também retorna a **faixa de IMC** que você se encontra, com um feedback visual de cores:
- **Abaixo do peso**: ${\textsf{\color{blue}Azul}}$
- **Peso normal**: ${\textsf{\color{green}Verde}}$
- **Sobrepeso**: ${\textsf{\color{orange}laranja}}$
- **Obesidade**: ${\textsf{\color{red}Vermelho}}$

A fórmula utilizada para o calculo de IMC é ```peso / (altura^2)```

## Como rodar o projeto?
Basta clicar no link do Github pages

https://spidercaio.github.io/calculadora-imc/

## Exemplo de uso
### Caso 1: Abaixo do peso
<img width="1364" height="593" alt="image" src="https://github.com/user-attachments/assets/256aabf5-b9bc-4537-b4b8-65c088cf085e" />

### Caso 2: Peso normal
<img width="1365" height="596" alt="image" src="https://github.com/user-attachments/assets/0af956ad-4c7f-436f-bc8d-ff11210ff199" />

### Caso 3: Sobrepeso
<img width="1365" height="594" alt="image" src="https://github.com/user-attachments/assets/e583ab0a-86ad-4403-a59a-f38fe264432d" />

### Caso 4: Obesidade
<img width="1365" height="597" alt="image" src="https://github.com/user-attachments/assets/16c331db-6705-4039-be8c-acb4d519cc07" />

### Caso 5: Altura ou peso inválido
<img width="1365" height="592" alt="image" src="https://github.com/user-attachments/assets/db07eea0-bb19-4511-9024-aab925b5ac41" />

### Caso 6: Valor nulo ou negativo
<img width="1365" height="595" alt="image" src="https://github.com/user-attachments/assets/3ef000ba-91a9-4d7f-b570-0213e5e41490" />


## Conceitos aplicados
- DOM, funções, tratamento de entradas diversas, condicionais ```if-else``` e ```switch-case``` (JavaScript)
- Media Queries, Mobile First, IDs e Classes, unidade de medida ```rem```, display flex (CSS)
- Formulários, HTML semântico, otimização para leitores de tela (HTML)
- ```git remote add origin```, ```git add .```, ```git commit -m```, ```git push```, ```git clone```, ```git pull``` (Git)

## Desafios durante o desenvolvimento
Após o desenvolvimento das funcionalidades essenciais, tive de lidar com multiplos casos possíveis de entradas do usuário que poderiam ocasionar em erros de saída, como a saída nula (NaN). Tive que limitar, através de condicionais, o intervalo de entrada do usuário:
- Não é possível enviar o formulário em branco, com valores negativos ou iguais a 0
- O peso não pode ser menor do que a altura, visto que a altura é em metros
- O peso e a altura não podem ultrapassar os valores máximos que são humanamente possíveis

Para validar esses cenários, desenvolvi uma função exclusivamente para isso, para obedecer o padrão de que cada função executa apenas um único tipo de ação.
