# Simulador de Entregas com Drones - Desafio Técnico DTI (Diego Portella)

Este projeto é uma simulação de um sistema de logística de entregas urbanas utilizando uma frota de drones, desenvolvido como parte do processo seletivo da DTI Digital.

A aplicação consiste em um backend Node.js que gerencia a lógica da simulação e uma interface de frontend em React que exibe o status da operação em tempo real.

## Funcionalidades Implementadas

* **Backend (Node.js & Express):**
    * Simulação baseada em "ticks" que roda de forma autônoma.
    * [cite_start]Máquina de estados completa para os drones (`Idle`, `Carregando`, `Em voo`, `Entregando`, `Retornando`). [cite: 351]
    * [cite_start]Algoritmo de alocação que atribui pacotes a drones com base em prioridade e capacidade. [cite: 327, 347]
    * [cite_start]**Funcionalidade Avançada:** Simulação de bateria, onde o consumo é baseado na distância percorrida e os drones só aceitam missões se tiverem carga suficiente para a ida e volta. [cite: 334]
    * [cite_start]API RESTful para consulta de status e criação de pedidos. [cite: 354]

* **Frontend (React & Vite):**
    * Dashboard que exibe o status de todos os drones em tempo real.
    * Atualização automática da interface a cada 3 segundos sem a necessidade de recarregar a página.
    * [cite_start]Painel de Métricas que exibe a quantidade total de entregas já realizadas. [cite: 373]
    * Estilização com CSS para uma interface clara e informativa, com cores dinâmicas para cada status de drone.

* **Testes (Jest):**
    * [cite_start]Suíte de testes unitários para a lógica central da simulação, garantindo a qualidade e o comportamento esperado do código. [cite: 363, 388]

## Tecnologias Utilizadas

* **Backend:** Node.js, Express.js
* **Frontend:** React, Vite
* **Testes:** Jest

## Como Executar o Projeto

**Pré-requisitos:** Node.js (versão 18 ou superior) e npm.

1.  **Clonar o Repositório:**
    ```bash
    git clone [URL_DO_SEU_REPOSITORIO_AQUI]
    cd desafio-dti
    ```

2.  **Instalar Dependências do Backend:**
    ```bash
    cd backend
    npm install
    ```

3.  **Instalar Dependências do Frontend:**
    ```bash
    cd ../frontend
    npm install
    ```

4.  **Executar a Aplicação:**
    Você precisará de **dois terminais** abertos.

    * **No primeiro terminal (para o backend):**
        ```bash
        cd backend
        node src/index.js
        # O servidor estará rodando em http://localhost:3001
        ```

    * **No segundo terminal (para o frontend):**
        ```bash
        cd frontend
        npm run dev
        # A aplicação estará acessível em http://localhost:5173 (ou outra porta indicada)
        ```

5.  **Testar a Aplicação:**
    * Abra o dashboard no navegador.
    * Para criar pedidos, use a extensão REST Client do VS Code com o arquivo `backend/api.http`.