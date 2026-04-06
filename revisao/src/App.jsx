import CartaoUsuario from "./components/cartaoUsuario";
import ContadorTravado from "./components/contadorTravado";
import ListaInvisivel from "./components/listaInvisivel";
import PainelAlunos from "./components/painelAlunos";
import ListagemAntiga from "./components/listagemAntiga";
import AlertaPerigoso from "./components/alertaPerigoso";
import BuscaSegura from "./components/buscaSegura";
import Mural from "./components/mural";
import CaixaVermelha from "./components/caixaVermelha";
import AtualizaOcupacao from "./components/atualizaOcupacao";
import Catalogo from "./components/catalogo";
import PainelVip from "./components/painelVip";
import DepositoDuplo from "./components/depositoDuplo";
import BuscaAtenta from "./components/buscaAtenta";

export default function App() {
  const produtos = [
    { id: 1, nome: "Notebook" },
    { id: 2, nome: "Mouse" }
  ];

  return (
    <div>
      <CartaoUsuario nomePerfil="João" idade={25} />
      <ContadorTravado />
      <ListaInvisivel />
      <PainelAlunos />
      <ListagemAntiga />
      <AlertaPerigoso />
      <BuscaSegura />
      <Mural />
      <CaixaVermelha />
      <AtualizaOcupacao />
      <Catalogo produtos={produtos} />
      <PainelVip isVip={true} />
      <DepositoDuplo />
      <BuscaAtenta />
    </div>
  );
}