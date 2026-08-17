import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Image,
  ImageBackground,
} from "react-native";

/* =====================================================
   CORES DO ALUNO+
===================================================== */

const COLORS = {
  azulEscuro: "#194569",
  azulMedio: "#5F84A2",
  azulClaro: "#91AEC4",
  azulSuave: "#B7D0E1",
  azulMuitoClaro: "#CADEED",
  fundo: "#DBECF4",
  branco: "#FFFFFF",
  cinza: "#666666",
  vermelho: "#E53935",
  verde: "#2E7D32",
};

/* =====================================================
   ALUNOS INICIAIS
===================================================== */

const alunosIniciais = [
  {
    id: "1",
    nome: "Maria Silva",
    email: "maria@email.com",
    idade: "17",
    curso: "Informática",
    turma: "3ºA",
    telefone: "(11) 99999-1111",
    matricula: "2026001",
  },
  {
    id: "2",
    nome: "João Santos",
    email: "joao@email.com",
    idade: "18",
    curso: "Administração",
    turma: "3ºB",
    telefone: "(11) 99999-2222",
    matricula: "2026002",
  },
  {
    id: "3",
    nome: "Ana Oliveira",
    email: "ana@email.com",
    idade: "17",
    curso: "Desenvolvimento de Sistemas",
    turma: "2ºA",
    telefone: "(11) 99999-3333",
    matricula: "2026003",
  },
];

/* =====================================================
   APP PRINCIPAL
===================================================== */

export default function App() {
  const [tela, setTela] = useState("inicio");

  const [alunos, setAlunos] =
    useState(alunosIniciais);

  const [alunoSelecionado, setAlunoSelecionado] =
    useState(null);

  const [mensagem, setMensagem] =
    useState("");

  const [modalExclusao, setModalExclusao] =
    useState(false);

  const [alunoParaExcluir, setAlunoParaExcluir] =
    useState(null);

  /* ===================================================
     MENSAGEM
  =================================================== */

  function mostrarMensagem(texto) {
    setMensagem(texto);

    setTimeout(() => {
      setMensagem("");
    }, 3000);
  }

  /* ===================================================
     DETALHES
  =================================================== */

  function abrirDetalhes(aluno) {
    setAlunoSelecionado(aluno);
    setTela("detalhes");
  }

  /* ===================================================
     EDIÇÃO
  =================================================== */

  function abrirEdicao(aluno) {
    setAlunoSelecionado(aluno);
    setTela("editar");
  }

  /* ===================================================
     EXCLUSÃO
  =================================================== */

  function solicitarExclusao(aluno) {
    setAlunoParaExcluir(aluno);
    setModalExclusao(true);
  }

  function cancelarExclusao() {
    setAlunoParaExcluir(null);
    setModalExclusao(false);
  }

  function confirmarExclusao() {
    if (!alunoParaExcluir) return;

    setAlunos((listaAtual) =>
      listaAtual.filter(
        (aluno) =>
          aluno.id !== alunoParaExcluir.id
      )
    );

    setAlunoSelecionado(null);
    setAlunoParaExcluir(null);
    setModalExclusao(false);

    setTela("lista");

    mostrarMensagem(
      "Aluno excluído com sucesso."
    );
  }

  /* ===================================================
     CADASTRO
  =================================================== */

  function cadastrarAluno(novoAluno) {
    setAlunos((listaAtual) => [
      ...listaAtual,
      novoAluno,
    ]);

    setTela("lista");

    mostrarMensagem(
      "Aluno cadastrado com sucesso."
    );
  }

  /* ===================================================
     SALVAR EDIÇÃO
  =================================================== */

  function salvarAluno(alunoAtualizado) {
    setAlunos((listaAtual) =>
      listaAtual.map((aluno) =>
        aluno.id === alunoAtualizado.id
          ? alunoAtualizado
          : aluno
      )
    );

    setAlunoSelecionado(alunoAtualizado);

    setTela("detalhes");

    mostrarMensagem(
      "Alterações salvas com sucesso."
    );
  }

  /* ===================================================
     CONTEÚDO DAS TELAS
  =================================================== */

  let conteudo;

  if (tela === "inicio") {
    conteudo = (
      <TelaInicio
        navegar={setTela}
      />
    );
  }

  if (tela === "cadastro") {
    conteudo = (
      <TelaCadastro
        voltar={() => setTela("inicio")}
        cadastrar={cadastrarAluno}
      />
    );
  }

  if (tela === "lista") {
    conteudo = (
      <TelaLista
        alunos={alunos}
        mensagem={mensagem}
        voltar={() => setTela("inicio")}
        adicionar={() => setTela("cadastro")}
        detalhes={abrirDetalhes}
        editar={abrirEdicao}
        excluir={solicitarExclusao}
      />
    );
  }

  if (tela === "detalhes") {
    conteudo = (
      <TelaDetalhes
        aluno={alunoSelecionado}
        mensagem={mensagem}
        voltar={() => setTela("lista")}
        editar={() =>
          abrirEdicao(alunoSelecionado)
        }
        excluir={() =>
          solicitarExclusao(alunoSelecionado)
        }
      />
    );
  }

  if (tela === "editar") {
    conteudo = (
      <TelaEditar
        aluno={alunoSelecionado}
        voltar={() => setTela("detalhes")}
        salvar={salvarAluno}
      />
    );
  }

  return (
    <View style={styles.app}>

      {conteudo}

      {/* MODAL DE EXCLUSÃO */}

      {modalExclusao && (
        <ModalExclusao
          aluno={alunoParaExcluir}
          cancelar={cancelarExclusao}
          confirmar={confirmarExclusao}
        />
      )}

    </View>
  );
}

/* =====================================================
   TELA INICIAL
===================================================== */

function TelaInicio({ navegar }) {
  return (
    <ImageBackground
      source={require("./assets/fundo.png")}
      style={styles.fundoInicio}
      resizeMode="cover"
    >

      {/* CAMADA AZUL TRANSPARENTE */}

      <View style={styles.overlayInicio}>

        <SafeAreaView style={styles.safeInicio}>

          <ScrollView
            contentContainerStyle={
              styles.inicioContainer
            }
          >

            {/* LOGO */}

            <Image
              source={require("./assets/logo.png")}
              style={styles.logoInicio}
              resizeMode="contain"
            />

            {/* TÍTULO */}

            <Text style={styles.tituloPrincipal}>
              ALUNO+
            </Text>

            <Text style={styles.subtitulo}>
              Sistema de Cadastro de Alunos
            </Text>

            <Text style={styles.descricaoInicio}>
              Cadastre, consulte e gerencie
              informações de alunos de forma
              simples e organizada.
            </Text>

            {/* BOTÃO CADASTRAR */}

            <TouchableOpacity
              style={styles.botaoPrincipal}
              onPress={() =>
                navegar("cadastro")
              }
            >

              <Text style={styles.textoBotao}>
                Cadastrar aluno
              </Text>

            </TouchableOpacity>

            {/* BOTÃO CONSULTAR */}

            <TouchableOpacity
              style={styles.botaoSecundario}
              onPress={() =>
                navegar("lista")
              }
            >

              <Text
                style={styles.textoBotaoSecundario}
              >
                Consultar alunos
              </Text>

            </TouchableOpacity>

          </ScrollView>

        </SafeAreaView>

      </View>

    </ImageBackground>
  );
}

/* =====================================================
   TELA DE CADASTRO
===================================================== */

function TelaCadastro({
  voltar,
  cadastrar,
}) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState("");
  const [curso, setCurso] = useState("");
  const [turma, setTurma] = useState("");
  const [telefone, setTelefone] = useState("");

  function realizarCadastro() {

    if (
      !nome.trim() ||
      !email.trim() ||
      !idade.trim() ||
      !curso.trim() ||
      !turma.trim() ||
      !telefone.trim()
    ) {
      console.log(
        "Preencha todos os campos."
      );
      return;
    }

    const novoAluno = {
      id: Date.now().toString(),

      nome: nome.trim(),

      email: email.trim(),

      idade: idade.trim(),

      curso: curso.trim(),

      turma: turma.trim(),

      telefone: telefone.trim(),

      matricula:
        "2026" +
        String(Date.now()).slice(-3),
    };

    cadastrar(novoAluno);
  }

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView>

        <Header
          titulo="Cadastrar aluno"
          voltar={voltar}
        />

        <View style={styles.formulario}>

          <Campo
            label="Nome completo"
            value={nome}
            onChangeText={setNome}
            placeholder="Digite o nome"
          />

          <Campo
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            placeholder="Digite o e-mail"
            keyboardType="email-address"
          />

          <Campo
            label="Idade"
            value={idade}
            onChangeText={setIdade}
            placeholder="Digite a idade"
            keyboardType="numeric"
          />

          <Campo
            label="Curso"
            value={curso}
            onChangeText={setCurso}
            placeholder="Digite o curso"
          />

          <Campo
            label="Turma"
            value={turma}
            onChangeText={setTurma}
            placeholder="Ex.: 3ºA"
          />

          <Campo
            label="Telefone"
            value={telefone}
            onChangeText={setTelefone}
            placeholder="(11) 99999-9999"
            keyboardType="phone-pad"
          />

          <TouchableOpacity
            style={styles.botaoPrincipal}
            onPress={realizarCadastro}
          >

            <Text style={styles.textoBotao}>
              Cadastrar
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoCancelar}
            onPress={voltar}
          >

            <Text style={styles.textoCancelar}>
              Cancelar
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

/* =====================================================
   TELA DE LISTA
===================================================== */

function TelaLista({
  alunos,
  mensagem,
  voltar,
  adicionar,
  detalhes,
  editar,
  excluir,
}) {

  const [pesquisa, setPesquisa] =
    useState("");

  const alunosFiltrados =
    alunos.filter((aluno) =>
      aluno.nome
        .toLowerCase()
        .includes(
          pesquisa.toLowerCase()
        )
    );

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.listaContainer}>

        <Header
          titulo="Alunos cadastrados"
          voltar={voltar}
        />

        {/* MENSAGEM */}

        {mensagem !== "" && (
          <View
            style={styles.mensagemSucesso}
          >

            <Text
              style={styles.textoMensagem}
            >
              {mensagem}
            </Text>

          </View>
        )}

        {/* PESQUISA */}

        <View
          style={styles.pesquisaContainer}
        >

          <Text
            style={styles.iconePesquisa}
          >
            🔍
          </Text>

          <TextInput
            style={styles.inputPesquisa}
            placeholder="Pesquisar aluno..."
            placeholderTextColor="#999"
            value={pesquisa}
            onChangeText={setPesquisa}
          />

        </View>

        {/* LISTA */}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.lista}
        >

          {alunosFiltrados.length === 0 ? (

            <View
              style={styles.semResultado}
            >

              <Text
                style={
                  styles.semResultadoTitulo
                }
              >
                Nenhum aluno encontrado
              </Text>

              <Text
                style={
                  styles.semResultadoTexto
                }
              >
                Tente pesquisar outro nome.
              </Text>

            </View>

          ) : (

            alunosFiltrados.map(
              (aluno) => (

                <CardAluno
                  key={aluno.id}
                  aluno={aluno}
                  detalhes={detalhes}
                  editar={editar}
                  excluir={excluir}
                />

              )
            )

          )}

        </ScrollView>

        {/* BOTÃO ADICIONAR */}

        <TouchableOpacity
          style={styles.botaoAdicionar}
          onPress={adicionar}
        >

          <Text
            style={styles.textoAdicionar}
          >
            + Adicionar aluno
          </Text>

        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}

/* =====================================================
   CARD DO ALUNO
===================================================== */

function CardAluno({
  aluno,
  detalhes,
  editar,
  excluir,
}) {

  return (
    <View style={styles.card}>

      <View style={styles.cardCabecalho}>

        <View style={styles.avatar}>

          <Text style={styles.avatarTexto}>
            {aluno.nome
              .charAt(0)
              .toUpperCase()}
          </Text>

        </View>

        <View
          style={styles.cardInformacoes}
        >

          <Text style={styles.nomeAluno}>
            {aluno.nome}
          </Text>

          <Text style={styles.cursoAluno}>
            {aluno.curso}
          </Text>

          <Text style={styles.dadoAluno}>
            Turma: {aluno.turma}
          </Text>

          <Text style={styles.dadoAluno}>
            Matrícula: {aluno.matricula}
          </Text>

        </View>

      </View>

      {/* BOTÕES */}

      <View style={styles.acoesCard}>

        <TouchableOpacity
          style={styles.botaoDetalhes}
          onPress={() =>
            detalhes(aluno)
          }
        >

          <Text style={styles.textoAcao}>
            Detalhes
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoEditar}
          onPress={() =>
            editar(aluno)
          }
        >

          <Text style={styles.textoAcao}>
            Editar
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoExcluir}
          onPress={() =>
            excluir(aluno)
          }
        >

          <Text
            style={styles.textoAcaoBranco}
          >
            Excluir
          </Text>

        </TouchableOpacity>

      </View>

    </View>
  );
}

/* =====================================================
   TELA DE DETALHES
===================================================== */

function TelaDetalhes({
  aluno,
  mensagem,
  voltar,
  editar,
  excluir,
}) {

  if (!aluno) return null;

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView>

        <Header
          titulo="Informações Acadêmicas"
          voltar={voltar}
        />

        {mensagem !== "" && (
          <View
            style={styles.mensagemSucesso}
          >

            <Text
              style={styles.textoMensagem}
            >
              {mensagem}
            </Text>

          </View>
        )}

        <View
          style={styles.detalhesContainer}
        >

          {/* FOTO/AVATAR */}

          <View
            style={styles.avatarGrande}
          >

            <Text
              style={
                styles.avatarGrandeTexto
              }
            >
              {aluno.nome
                .charAt(0)
                .toUpperCase()}
            </Text>

          </View>

          <Text
            style={styles.nomeDetalhes}
          >
            {aluno.nome}
          </Text>

          <Text
            style={
              styles.matriculaDetalhes
            }
          >
            Matrícula: {aluno.matricula}
          </Text>

          {/* INFORMAÇÕES */}

          <View style={styles.infoBox}>

            <Info
              titulo="Nome completo"
              valor={aluno.nome}
            />

            <Info
              titulo="E-mail"
              valor={aluno.email}
            />

            <Info
              titulo="Idade"
              valor={aluno.idade}
            />

            <Info
              titulo="Curso"
              valor={aluno.curso}
            />

            <Info
              titulo="Turma"
              valor={aluno.turma}
            />

            <Info
              titulo="Telefone"
              valor={aluno.telefone}
            />

          </View>

          {/* EDITAR */}

          <TouchableOpacity
            style={styles.botaoPrincipal}
            onPress={editar}
          >

            <Text style={styles.textoBotao}>
              Editar aluno
            </Text>

          </TouchableOpacity>

          {/* EXCLUIR */}

          <TouchableOpacity
            style={
              styles.botaoExcluirGrande
            }
            onPress={excluir}
          >

            <Text
              style={
                styles.textoExcluirGrande
              }
            >
              Excluir cadastro
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

/* =====================================================
   TELA DE EDIÇÃO
===================================================== */

function TelaEditar({
  aluno,
  voltar,
  salvar,
}) {

  const [nome, setNome] =
    useState(aluno.nome);

  const [email, setEmail] =
    useState(aluno.email);

  const [idade, setIdade] =
    useState(aluno.idade);

  const [curso, setCurso] =
    useState(aluno.curso);

  const [turma, setTurma] =
    useState(aluno.turma);

  const [telefone, setTelefone] =
    useState(aluno.telefone);

  function salvarAlteracoes() {

    if (
      !nome.trim() ||
      !email.trim() ||
      !idade.trim() ||
      !curso.trim() ||
      !turma.trim() ||
      !telefone.trim()
    ) {
      console.log(
        "Preencha todos os campos."
      );

      return;
    }

    const atualizado = {
      ...aluno,

      nome: nome.trim(),

      email: email.trim(),

      idade: idade.trim(),

      curso: curso.trim(),

      turma: turma.trim(),

      telefone: telefone.trim(),
    };

    salvar(atualizado);
  }

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView>

        <Header
          titulo="Editar aluno"
          voltar={voltar}
        />

        <View style={styles.formulario}>

          <Campo
            label="Nome completo"
            value={nome}
            onChangeText={setNome}
          />

          <Campo
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <Campo
            label="Idade"
            value={idade}
            onChangeText={setIdade}
            keyboardType="numeric"
          />

          <Campo
            label="Curso"
            value={curso}
            onChangeText={setCurso}
          />

          <Campo
            label="Turma"
            value={turma}
            onChangeText={setTurma}
          />

          <Campo
            label="Telefone"
            value={telefone}
            onChangeText={setTelefone}
            keyboardType="phone-pad"
          />

          <TouchableOpacity
            style={styles.botaoPrincipal}
            onPress={
              salvarAlteracoes
            }
          >

            <Text style={styles.textoBotao}>
              Salvar alterações
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoCancelar}
            onPress={voltar}
          >

            <Text
              style={styles.textoCancelar}
            >
              Cancelar
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

/* =====================================================
   CAMPO
===================================================== */

function Campo({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
}) {

  return (
    <View
      style={styles.campoContainer}
    >

      <Text style={styles.label}>
        {label}
      </Text>

      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#999"
        keyboardType={keyboardType}
      />

    </View>
  );
}

/* =====================================================
   HEADER
===================================================== */

function Header({
  titulo,
  voltar,
}) {

  return (
    <View style={styles.header}>

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={voltar}
      >

        <Text
          style={styles.textoVoltar}
        >
          ←
        </Text>

      </TouchableOpacity>

      <Text
        style={styles.tituloHeader}
      >
        {titulo}
      </Text>

    </View>
  );
}

/* =====================================================
   INFORMAÇÃO
===================================================== */

function Info({
  titulo,
  valor,
}) {

  return (
    <View style={styles.infoItem}>

      <Text
        style={styles.infoTitulo}
      >
        {titulo}
      </Text>

      <Text
        style={styles.infoValor}
      >
        {valor}
      </Text>

    </View>
  );
}

/* =====================================================
   MODAL DE EXCLUSÃO
===================================================== */

function ModalExclusao({
  aluno,
  cancelar,
  confirmar,
}) {

  if (!aluno) return null;

  return (
    <View style={styles.modalFundo}>

      <View style={styles.modalCaixa}>

        {/* ÍCONE */}

        <View style={styles.modalIcone}>

          <Text
            style={
              styles.modalIconeTexto
            }
          >
            !
          </Text>

        </View>

        {/* TÍTULO */}

        <Text
          style={styles.modalTitulo}
        >
          Excluir cadastro?
        </Text>

        {/* DESCRIÇÃO */}

        <Text
          style={styles.modalTexto}
        >
          Tem certeza de que deseja
          excluir este aluno?
        </Text>

        {/* ALUNO */}

        <Text
          style={styles.modalAluno}
        >
          {aluno.nome}
        </Text>

        {/* BOTÕES */}

        <View
          style={styles.modalBotoes}
        >

          <TouchableOpacity
            style={
              styles.modalCancelar
            }
            onPress={cancelar}
          >

            <Text
              style={
                styles.modalTextoCancelar
              }
            >
              Cancelar
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={
              styles.modalExcluir
            }
            onPress={confirmar}
          >

            <Text
              style={
                styles.modalTextoExcluir
              }
            >
              Excluir
            </Text>

          </TouchableOpacity>

        </View>

      </View>

    </View>
  );
}

/* =====================================================
   ESTILOS
===================================================== */

const styles = StyleSheet.create({

  app: {
    flex: 1,
  },

  container: {
    flex: 1,
    backgroundColor:
      COLORS.fundo,
  },

  /* ===================================================
     FUNDO DA TELA INICIAL
  =================================================== */

  fundoInicio: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  overlayInicio: {
    flex: 1,

    backgroundColor:
      "rgba(25, 69, 105, 0.35)",
  },

  safeInicio: {
    flex: 1,
  },

  inicioContainer: {
    flexGrow: 1,

    alignItems: "center",

    justifyContent: "center",

    padding: 25,
  },

  /* ===================================================
     LOGO
  =================================================== */

  logoInicio: {
    width: 150,
    height: 150,

    marginBottom: 12,
  },

  /* ===================================================
     INÍCIO
  =================================================== */

  tituloPrincipal: {
    color: COLORS.branco,

    fontSize: 32,

    fontWeight: "bold",

    textAlign: "center",
  },

  subtitulo: {
    color: COLORS.branco,

    fontSize: 15,

    marginTop: 5,

    textAlign: "center",
  },

  descricaoInicio: {
    color: COLORS.branco,

    fontSize: 15,

    lineHeight: 22,

    textAlign: "center",

    maxWidth: 330,

    marginTop: 20,

    marginBottom: 20,
  },

  /* ===================================================
     BOTÕES
  =================================================== */

  botaoPrincipal: {
    width: "100%",

    minHeight: 50,

    backgroundColor:
      COLORS.azulEscuro,

    borderRadius: 10,

    justifyContent: "center",

    alignItems: "center",

    marginTop: 12,

    paddingHorizontal: 15,
  },

  textoBotao: {
    color: COLORS.branco,

    fontSize: 15,

    fontWeight: "bold",
  },

  botaoSecundario: {
    width: "100%",

    minHeight: 50,

    backgroundColor:
      COLORS.azulMedio,

    borderRadius: 10,

    justifyContent: "center",

    alignItems: "center",

    marginTop: 12,
  },

  textoBotaoSecundario: {
    color: COLORS.branco,

    fontSize: 15,

    fontWeight: "bold",
  },

  botaoCancelar: {
    alignItems: "center",

    padding: 13,

    marginTop: 5,
  },

  textoCancelar: {
    color: COLORS.cinza,

    fontWeight: "bold",
  },

  /* ===================================================
     HEADER
  =================================================== */

  header: {
    height: 70,

    backgroundColor:
      COLORS.azulEscuro,

    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: 12,
  },

  botaoVoltar: {
    width: 45,

    height: 45,

    justifyContent: "center",

    alignItems: "center",
  },

  textoVoltar: {
    color: COLORS.branco,

    fontSize: 30,
  },

  tituloHeader: {
    color: COLORS.branco,

    fontSize: 20,

    fontWeight: "bold",

    marginLeft: 5,
  },

  /* ===================================================
     FORMULÁRIO
  =================================================== */

  formulario: {
    backgroundColor:
      COLORS.branco,

    margin: 18,

    padding: 20,

    borderRadius: 15,

    elevation: 3,
  },

  campoContainer: {
    marginBottom: 15,
  },

  label: {
    color:
      COLORS.azulEscuro,

    fontSize: 14,

    fontWeight: "600",

    marginBottom: 6,
  },

  input: {
    height: 45,

    borderWidth: 1,

    borderColor:
      COLORS.azulClaro,

    borderRadius: 7,

    paddingHorizontal: 12,

    backgroundColor:
      "#FAFCFD",

    color: "#222",
  },

  /* ===================================================
     LISTA
  =================================================== */

  listaContainer: {
    flex: 1,
  },

  pesquisaContainer: {
    margin: 15,

    height: 48,

    backgroundColor:
      COLORS.branco,

    borderRadius: 10,

    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: 12,

    borderWidth: 1,

    borderColor:
      COLORS.azulClaro,
  },

  iconePesquisa: {
    fontSize: 17,

    marginRight: 8,
  },

  inputPesquisa: {
    flex: 1,

    fontSize: 14,

    color: "#222",
  },

  lista: {
    padding: 15,

    paddingBottom: 100,
  },

  card: {
    backgroundColor:
      COLORS.branco,

    borderRadius: 13,

    padding: 15,

    marginBottom: 13,

    elevation: 3,
  },

  cardCabecalho: {
    flexDirection: "row",
  },

  avatar: {
    width: 45,

    height: 45,

    borderRadius: 23,

    backgroundColor:
      COLORS.azulSuave,

    justifyContent: "center",

    alignItems: "center",
  },

  avatarTexto: {
    color:
      COLORS.azulEscuro,

    fontSize: 18,

    fontWeight: "bold",
  },

  cardInformacoes: {
    flex: 1,

    marginLeft: 12,
  },

  nomeAluno: {
    fontSize: 16,

    fontWeight: "bold",

    color:
      COLORS.azulEscuro,
  },

  cursoAluno: {
    fontSize: 13,

    color:
      COLORS.azulMedio,

    marginTop: 3,
  },

  dadoAluno: {
    fontSize: 12,

    color:
      COLORS.cinza,

    marginTop: 2,
  },

  acoesCard: {
    flexDirection: "row",

    marginTop: 13,
  },

  botaoDetalhes: {
    flex: 1,

    backgroundColor:
      COLORS.azulEscuro,

    padding: 9,

    borderRadius: 7,

    alignItems: "center",

    marginRight: 4,
  },

  botaoEditar: {
    flex: 1,

    backgroundColor:
      COLORS.azulMedio,

    padding: 9,

    borderRadius: 7,

    alignItems: "center",

    marginHorizontal: 2,
  },

  botaoExcluir: {
    flex: 1,

    backgroundColor:
      COLORS.vermelho,

    padding: 9,

    borderRadius: 7,

    alignItems: "center",

    marginLeft: 4,
  },

  textoAcao: {
    color:
      COLORS.branco,

    fontSize: 11,

    fontWeight: "bold",
  },

  textoAcaoBranco: {
    color:
      COLORS.branco,

    fontSize: 11,

    fontWeight: "bold",
  },

  botaoAdicionar: {
    position: "absolute",

    bottom: 20,

    right: 20,

    backgroundColor:
      COLORS.azulEscuro,

    paddingHorizontal: 18,

    paddingVertical: 14,

    borderRadius: 30,

    elevation: 5,
  },

  textoAdicionar: {
    color:
      COLORS.branco,

    fontWeight: "bold",
  },

  /* ===================================================
     MENSAGEM
  =================================================== */

  mensagemSucesso: {
    backgroundColor:
      "#DDF3E1",

    margin: 15,

    marginBottom: 0,

    padding: 12,

    borderRadius: 8,

    borderLeftWidth: 4,

    borderLeftColor:
      COLORS.verde,
  },

  textoMensagem: {
    color:
      COLORS.verde,

    fontWeight: "600",
  },

  semResultado: {
    alignItems: "center",

    justifyContent: "center",

    padding: 40,
  },

  semResultadoTitulo: {
    color:
      COLORS.azulEscuro,

    fontSize: 17,

    fontWeight: "bold",
  },

  semResultadoTexto: {
    color:
      COLORS.cinza,

    marginTop: 7,

    textAlign: "center",
  },

  /* ===================================================
     DETALHES
  =================================================== */

  detalhesContainer: {
    backgroundColor:
      COLORS.branco,

    margin: 18,

    padding: 20,

    borderRadius: 15,

    alignItems: "center",

    elevation: 3,
  },

  avatarGrande: {
    width: 85,

    height: 85,

    borderRadius: 43,

    backgroundColor:
      COLORS.azulSuave,

    justifyContent: "center",

    alignItems: "center",
  },

  avatarGrandeTexto: {
    color:
      COLORS.azulEscuro,

    fontSize: 32,

    fontWeight: "bold",
  },

  nomeDetalhes: {
    color:
      COLORS.azulEscuro,

    fontSize: 22,

    fontWeight: "bold",

    marginTop: 12,

    textAlign: "center",
  },

  matriculaDetalhes: {
    color:
      COLORS.azulMedio,

    marginTop: 4,
  },

  infoBox: {
    width: "100%",

    marginTop: 20,
  },

  infoItem: {
    borderBottomWidth: 1,

    borderBottomColor:
      COLORS.azulMuitoClaro,

    paddingVertical: 11,
  },

  infoTitulo: {
    color:
      COLORS.azulMedio,

    fontSize: 12,

    fontWeight: "bold",
  },

  infoValor: {
    color: "#333",

    fontSize: 15,

    marginTop: 3,
  },

  botaoExcluirGrande: {
    width: "100%",

    backgroundColor:
      COLORS.vermelho,

    minHeight: 50,

    borderRadius: 10,

    justifyContent: "center",

    alignItems: "center",

    marginTop: 12,
  },

  textoExcluirGrande: {
    color:
      COLORS.branco,

    fontWeight: "bold",

    fontSize: 15,
  },

  /* ===================================================
     MODAL
  =================================================== */

  modalFundo: {
    position: "absolute",

    top: 0,

    left: 0,

    right: 0,

    bottom: 0,

    backgroundColor:
      "rgba(0,0,0,0.60)",

    justifyContent: "center",

    alignItems: "center",

    zIndex: 9999,

    elevation: 9999,
  },

  modalCaixa: {
    width: "85%",

    maxWidth: 380,

    backgroundColor:
      COLORS.branco,

    borderRadius: 16,

    padding: 25,

    alignItems: "center",

    elevation: 20,
  },

  modalIcone: {
    width: 50,

    height: 50,

    borderRadius: 25,

    backgroundColor:
      "#FFF1F1",

    borderWidth: 2,

    borderColor:
      COLORS.vermelho,

    justifyContent: "center",

    alignItems: "center",

    marginBottom: 12,
  },

  modalIconeTexto: {
    color:
      COLORS.vermelho,

    fontSize: 28,

    fontWeight: "bold",
  },

  modalTitulo: {
    fontSize: 20,

    fontWeight: "bold",

    color:
      COLORS.azulEscuro,

    marginBottom: 10,

    textAlign: "center",
  },

  modalTexto: {
    fontSize: 14,

    color:
      COLORS.cinza,

    textAlign: "center",

    lineHeight: 21,
  },

  modalAluno: {
    fontSize: 16,

    fontWeight: "bold",

    color:
      COLORS.azulEscuro,

    marginTop: 10,

    marginBottom: 20,

    textAlign: "center",
  },

  modalBotoes: {
    width: "100%",

    flexDirection: "row",
  },

  modalCancelar: {
    flex: 1,

    height: 45,

    borderRadius: 8,

    borderWidth: 1,

    borderColor:
      COLORS.azulClaro,

    justifyContent: "center",

    alignItems: "center",

    marginRight: 5,
  },

  modalExcluir: {
    flex: 1,

    height: 45,

    borderRadius: 8,

    backgroundColor:
      COLORS.vermelho,

    justifyContent: "center",

    alignItems: "center",

    marginLeft: 5,
  },

  modalTextoCancelar: {
    color:
      COLORS.azulEscuro,

    fontWeight: "bold",

    fontSize: 14,
  },

  modalTextoExcluir: {
    color:
      COLORS.branco,

    fontWeight: "bold",

    fontSize: 14,
  },

});