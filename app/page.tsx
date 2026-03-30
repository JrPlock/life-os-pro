"use client"; 

import { useState, useEffect, useRef } from "react";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

const defaultBancoExercicios: any = {
  "Peito, Ombro e Tríceps (Push)": ["Supino Reto", "Supino Inclinado", "Crucifixo", "Voador/Peck Deck", "Desenvolvimento", "Elevação Lateral", "Tríceps Polia", "Tríceps Testa", "Paralelas"],
  "Costas e Bíceps (Pull)": ["Puxada Frontal", "Remada Curvada", "Remada Baixa", "Pulldown", "Levantamento Terra", "Rosca Direta", "Rosca Martelo", "Rosca Scott", "Encolhimento"],
  "Pernas completas (Legs)": ["Agachamento Livre", "Leg Press", "Cadeira Extensora", "Mesa Flexora", "Cadeira Flexora", "Stiff", "Cadeira Abdutora", "Panturrilhas"],
  "Full Body (Corpo Todo)": ["Agachamento", "Supino", "Remada", "Terra", "Desenvolvimento", "Burpee", "Kettlebell Swing"],
  "Cardio / Aeróbico": ["Esteira", "Bicicleta Ergométrica", "Elíptico", "Corda", "Corrida de Rua", "Caminhada Rápida", "Escada"],
  "Mobilidade / Alongamento": ["Alongamento Dinâmico", "Liberação Miofascial", "Yoga", "Mobilidade de Quadril", "Mobilidade de Ombro", "Prancha"]
};

const defaultTiposDor = ["Cefaleia", "Muscular", "Articular", "Gastrintestinal", "Cólica", "Neuropática", "Fisgada/Pontada"];

const getLocalDateStr = (d = new Date()) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export default function Home() {
  const [isLocked, setIsLocked] = useState(true);
  const [pinInput, setPinInput] = useState("");
  const [erroLogin, setErroLogin] = useState(false);
  const [modalPerfilAberto, setModalPerfilAberto] = useState(false);
  const [modalRelatorioAberto, setModalRelatorioAberto] = useState(false); // NOVO MODAL DE RELATÓRIO

  const [perfil, setPerfil] = useState({
      nome: "",
      nascimento: "",
      peso: "",
      altura: "",
      tipoSanguineo: "",
      doencasCronicas: "",
      alergias: "",
      contatoEmergenciaNome: "",
      contatoEmergenciaTel: "",
      senhaAcesso: "0000" 
  });

  const [estaAberto, setEstaAberto] = useState(false);
  const [registros, setRegistros] = useState<any[]>([]);
  const [lembretes, setLembretes] = useState<any[]>([]);
  const [bancoExercicios, setBancoExercicios] = useState<any>(defaultBancoExercicios);
  const [tiposDor, setTiposDor] = useState<string[]>(defaultTiposDor); 
  
  const [carregado, setCarregado] = useState(false);
  const [busca, setBusca] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("Todos");
  
  const [registroEmEdicao, setRegistroEmEdicao] = useState<number | null>(null);
  const [modoPlantao, setModoPlantao] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [diasOcultos, setDiasOcultos] = useState<string[]>([]);
  const [diasGrafico, setDiasGrafico] = useState(7);

  const hojeFormatado = getLocalDateStr();
  const mesAtual = hojeFormatado.substring(0, 7);
  const [mesSelecionado, setMesSelecionado] = useState(mesAtual);

  const [categoria, setCategoria] = useState("Estudo/Agenda");
  const [humor, setHumor] = useState("Estável");
  const [realizado, setRealizado] = useState(true);
  const [nota, setNota] = useState("");
  const [dataAtividade, setDataAtividade] = useState(hojeFormatado);
  
  const [nivelAnsiedade, setNivelAnsiedade] = useState(5); 
  const [pressaoArterial, setPressaoArterial] = useState(""); 
  const [frequenciaCardiaca, setFrequenciaCardiaca] = useState(""); 
  const [oximetria, setOximetria] = useState(""); 
  const [nivelDor, setNivelDor] = useState(0); 
  const [tipoDorSelecionado, setTipoDorSelecionado] = useState("Cefaleia"); 
  const [novoTipoDorText, setNovoTipoDorText] = useState(""); 
  const [localDor, setLocalDor] = useState(""); 

  const [horasSono, setHorasSono] = useState(7); 
  const [qualidadeSono, setQualidadeSono] = useState("Razoável");
  const [despertaresSono, setDespertaresSono] = useState(0);
  const [teveInsonia, setTeveInsonia] = useState(false);
  const [acordouUrinar, setAcordouUrinar] = useState(false);

  const [tipoRefeicao, setTipoRefeicao] = useState("Almoço");
  const [tamanhoRefeicao, setTamanhoRefeicao] = useState("Satisfatório"); 
  
  const [quantidadeAgua, setQuantidadeAgua] = useState(250);
  const [horaAgua, setHoraAgua] = useState("08:00");
  const META_AGUA_DIARIA = 3000; 
  
  const [focoTreino, setFocoTreino] = useState("Peito, Ombro e Tríceps (Push)");
  const [intensidadeTreino, setIntensidadeTreino] = useState("Moderado");
  const [horaInicioTreino, setHoraInicioTreino] = useState("06:00");
  const [horaFimTreino, setHoraFimTreino] = useState("07:00");
  const [exerciciosSelecionados, setExerciciosSelecionados] = useState<string[]>([]);
  const [novoExercicioText, setNovoExercicioText] = useState("");

  const [horaEntradaTrabalho, setHoraEntradaTrabalho] = useState("07:00");
  const [horaSaidaTrabalho, setHoraSaidaTrabalho] = useState("19:00");
  const [nivelEstresseTrabalho, setNivelEstresseTrabalho] = useState(5);
  const [teveIntercorrencia, setTeveIntercorrencia] = useState(false);
  const [descIntercorrencia, setDescIntercorrencia] = useState("");
  const [lembreteTrabalho, setLembreteTrabalho] = useState("");

  const [disciplinaEstudo, setDisciplinaEstudo] = useState("");
  const [modalidadeAula, setModalidadeAula] = useState("Online / EAD");
  const [teveTrabalho, setTeveTrabalho] = useState(false);
  const [descTrabalho, setDescTrabalho] = useState("");
  const [dataEntregaTrabalho, setDataEntregaTrabalho] = useState(hojeFormatado);

  const [novoLembreteText, setNovoLembreteText] = useState("");

  useEffect(() => {
    const dadosRegistros = localStorage.getItem("@LifeOS:Registros_v10");
    const dadosLembretes = localStorage.getItem("@LifeOS:Lembretes_v10");
    const dadosBanco = localStorage.getItem("@LifeOS:BancoExercicios_v10");
    const dadosTiposDor = localStorage.getItem("@LifeOS:TiposDor_v10");
    const dadosPerfil = localStorage.getItem("@LifeOS:Perfil_v10");
    
    if (dadosRegistros) setRegistros(JSON.parse(dadosRegistros));
    if (dadosLembretes) setLembretes(JSON.parse(dadosLembretes));
    if (dadosBanco) setBancoExercicios(JSON.parse(dadosBanco));
    if (dadosTiposDor) setTiposDor(JSON.parse(dadosTiposDor));
    if (dadosPerfil) setPerfil(JSON.parse(dadosPerfil));
    
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (carregado) {
      localStorage.setItem("@LifeOS:Registros_v10", JSON.stringify(registros));
      localStorage.setItem("@LifeOS:Lembretes_v10", JSON.stringify(lembretes));
      localStorage.setItem("@LifeOS:BancoExercicios_v10", JSON.stringify(bancoExercicios));
      localStorage.setItem("@LifeOS:TiposDor_v10", JSON.stringify(tiposDor));
      localStorage.setItem("@LifeOS:Perfil_v10", JSON.stringify(perfil));
    }
  }, [registros, lembretes, bancoExercicios, tiposDor, perfil, carregado]);

  const tentarLogin = (e: any) => {
      e.preventDefault();
      if (pinInput === perfil.senhaAcesso) {
          setIsLocked(false);
          setErroLogin(false);
      } else {
          setErroLogin(true);
          setPinInput("");
      }
  };

  const calcularIdade = () => {
      if (!perfil.nascimento) return "--";
      const hoje = new Date();
      const nasc = new Date(perfil.nascimento);
      let idade = hoje.getFullYear() - nasc.getFullYear();
      const m = hoje.getMonth() - nasc.getMonth();
      if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) idade--;
      return idade;
  };

  const calcularIMC = () => {
      if (!perfil.peso || !perfil.altura) return "--";
      const p = parseFloat(perfil.peso);
      const a = parseFloat(perfil.altura);
      if (p > 0 && a > 0) {
          const imc = p / (a * a);
          return imc.toFixed(1);
      }
      return "--";
  };

  const zerarSistema = () => {
      const confirmacao = window.confirm("⚠️ ATENÇÃO EXTREMA!\n\nVocê está prestes a APAGAR TODOS os seus registros na linha do tempo e todos os seus lembretes.\n\nSua ficha médica e senha serão mantidas.\n\nDeseja realmente começar do zero?");
      if (confirmacao) {
          setRegistros([]); setLembretes([]);
          localStorage.setItem("@LifeOS:Registros_v10", JSON.stringify([]));
          localStorage.setItem("@LifeOS:Lembretes_v10", JSON.stringify([]));
          alert("Sistema zerado com sucesso! Um novo ciclo começou.");
      }
  };

  const exportarDados = () => {
    const dadosCompletos = { registros, lembretes, bancoExercicios, tiposDor, perfil };
    const blob = new Blob([JSON.stringify(dadosCompletos)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `lifeos-backup-${hojeFormatado}.json`;
    a.click();
  };

  const importarDados = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importado = JSON.parse(event.target?.result as string);
        if (importado.registros) {
            setRegistros(importado.registros);
            if (importado.lembretes) setLembretes(importado.lembretes);
            if (importado.bancoExercicios) setBancoExercicios(importado.bancoExercicios);
            if (importado.tiposDor) setTiposDor(importado.tiposDor);
            if (importado.perfil) setPerfil(importado.perfil);
        } else if (Array.isArray(importado)) { setRegistros(importado); }
        alert("Backup restaurado com sucesso!");
      } catch(err) { alert("Erro de importação."); }
    };
    reader.readAsText(file);
  };

  const adicionarLembrete = (e: any) => {
    if (e.key === 'Enter' && novoLembreteText.trim() !== "") {
      setLembretes([{ id: Date.now(), texto: novoLembreteText, feito: false }, ...lembretes]);
      setNovoLembreteText("");
    }
  };
  const toggleLembrete = (id: number) => setLembretes(lembretes.map(l => l.id === id ? { ...l, feito: !l.feito } : l));
  const apagarLembretesFeitos = () => setLembretes(lembretes.filter(l => !l.feito));

  const registrosDoMes = registros.filter(reg => reg.dataAtividade.substring(0, 7) === mesSelecionado);
  const registrosFiltrados = registrosDoMes.filter((reg) => {
    const atendeCat = filtroCategoria === "Todos" || reg.categoria.includes(filtroCategoria);
    const atendeBusca = reg.nota.toLowerCase().includes(busca.toLowerCase());
    return atendeCat && atendeBusca;
  });

  const registrosAgrupados = registrosFiltrados.reduce((acc: any, reg) => {
    const dia = reg.dataAtividade;
    if (!acc[dia]) acc[dia] = [];
    acc[dia].push(reg);
    return acc;
  }, {});

  // =========================================================================
  // MOTOR DE RELATÓRIOS (GERAÇÃO DE TXT)
  // =========================================================================
  const baixarRelatorio = (tipo: 'diario' | 'mensal') => {
      let texto = `================================================================\n`;
      texto += `               LIFE OS PRO - RELATÓRIO DE ACOMPANHAMENTO        \n`;
      texto += `================================================================\n\n`;
      
      texto += `[ FICHA DO PACIENTE / USUÁRIO ]\n`;
      texto += `👤 NOME: ${perfil.nome || 'Não preenchido'}\n`;
      texto += `🧬 SANGUE: ${perfil.tipoSanguineo || '--'} | IDADE: ${calcularIdade()} anos\n`;
      texto += `⚖️ PESO: ${perfil.peso || '--'} kg | ALTURA: ${perfil.altura || '--'} m | IMC: ${calcularIMC()}\n`;
      if(perfil.doencasCronicas) texto += `📋 HISTÓRICO: ${perfil.doencasCronicas}\n`;
      if(perfil.alergias) texto += `⚠️ ALERGIAS: ${perfil.alergias}\n`;
      if(perfil.contatoEmergenciaNome) texto += `🚨 EMERGÊNCIA: ${perfil.contatoEmergenciaNome} (${perfil.contatoEmergenciaTel})\n\n`;
      
      const dadosFiltrados = tipo === 'diario' ? registros.filter(r => r.dataAtividade === hojeFormatado) : registrosDoMes;
      const periodoStr = tipo === 'diario' ? new Date(hojeFormatado + "T12:00:00").toLocaleDateString('pt-BR') : `Mês de Referência: ${mesSelecionado}`;
      
      texto += `----------------------------------------------------------------\n`;
      texto += `📍 PERÍODO DE ANÁLISE: ${periodoStr}\n`;
      texto += `----------------------------------------------------------------\n\n`;
      
      if (dadosFiltrados.length === 0) {
          texto += `>>> Nenhum registro de atividade encontrado para este período. <<<\n`;
      } else {
          const dadosDoMesParaScore = tipo === 'mensal' ? registrosDoMes : registros.filter(r => r.dataAtividade.substring(0, 7) === hojeFormatado.substring(0, 7));
          const mockLifeScore = calcularLifeScore(); // Pega o cálculo atual

          texto += `[ INDICADORES GERAIS DE VITALIDADE (Base Mês) ]\n`;
          texto += `▶ Score: ${mockLifeScore.score}%\n`;
          texto += `▶ Status: ${mockLifeScore.status}\n`;
          texto += `▶ Diagnóstico/Dica: ${mockLifeScore.dica}\n\n`;

          const diasAgrupadosRelatorio = dadosFiltrados.reduce((acc: any, r: any) => {
              if(!acc[r.dataAtividade]) acc[r.dataAtividade] = [];
              acc[r.dataAtividade].push(r);
              return acc;
          }, {});

          Object.keys(diasAgrupadosRelatorio).sort().reverse().forEach(dia => {
              texto += `\n🗓️ [ DIA: ${new Date(dia + "T12:00:00").toLocaleDateString('pt-BR')} ] =====================================\n`;
              
              diasAgrupadosRelatorio[dia].forEach((reg: any) => {
                  texto += `\n>> Categoria: ${reg.categoria.toUpperCase()} ${reg.realizado ? '(✓ Realizado)' : '(✕ Pendente)'}\n`;
                  if (reg.horaCriacao) texto += `   Hora da Inserção: ${reg.horaCriacao}\n`;
                  
                  // Tratativas por categoria
                  if (reg.categoria === 'Saúde/Crises') {
                      if(reg.pressaoArterial) texto += `   - P.A.: ${reg.pressaoArterial} mmHg\n`;
                      if(reg.frequenciaCardiaca) texto += `   - Frequência Cardíaca: ${reg.frequenciaCardiaca} bpm\n`;
                      if(reg.oximetria) texto += `   - Oximetria: ${reg.oximetria}% SpO2\n`;
                      texto += `   - Nível de Ansiedade: ${reg.nivelAnsiedade}/10\n`;
                      if(reg.nivelDor > 0) texto += `   - Nível de Dor: ${reg.nivelDor}/10 | Tipo: [${reg.tipoDor}] | Local: ${reg.localDor || 'Não informado'}\n`;
                  }
                  else if (reg.categoria === 'Sono') {
                      texto += `   - Duração: ${reg.horasSono}h | Qualidade: ${reg.qualidadeSono}\n`;
                      texto += `   - Despertares Noturnos: ${reg.despertaresSono}\n`;
                      if(reg.teveInsonia) texto += `   [!] ALERTA CLÍNICO: Episódio de Insônia registrado.\n`;
                      if(reg.acordouUrinar) texto += `   [!] ALERTA CLÍNICO: Episódio de Nictúria registrado.\n`;
                  }
                  else if (reg.categoria === 'Treino') {
                      texto += `   - Horário: ${reg.horaInicioTreino} às ${reg.horaFimTreino} | Foco: ${reg.focoTreino}\n`;
                      texto += `   - Intensidade do Esforço: ${reg.intensidadeTreino}\n`;
                      if(reg.exerciciosSelecionados?.length > 0) texto += `   - Ficha Executada: ${reg.exerciciosSelecionados.join(', ')}\n`;
                  }
                  else if (reg.categoria === 'Alimentação') {
                      texto += `   - Refeição: ${reg.tipoRefeicao} | Avaliação: ${reg.tamanhoRefeicao}\n`;
                      if(reg.tamanhoRefeicao === "Omitida/Jejum") texto += `   [!] ALERTA DE HIPERTROFIA: Refeição suprimida.\n`;
                  }
                  else if (reg.categoria === 'Hidratação') {
                      texto += `   - Volume Ingerido: ${reg.quantidadeAgua}ml às ${reg.horaAgua}\n`;
                  }
                  else if (reg.categoria === 'Trabalho/Plantão') {
                      texto += `   - Turno: ${reg.horaEntradaTrabalho} às ${reg.horaSaidaTrabalho}\n`;
                      texto += `   - Nível de Estresse: ${reg.nivelEstresseTrabalho}/10\n`;
                      if(reg.teveIntercorrencia) texto += `   [!] ALERTA DE INTERCORRÊNCIA: ${reg.descIntercorrencia}\n`;
                  }
                  else if (reg.categoria === 'Estudo/Agenda') {
                      texto += `   - Matéria: ${reg.disciplinaEstudo || 'Geral'} (${reg.modalidadeAula})\n`;
                      if(reg.teveTrabalho) texto += `   - Entrega Programada: ${reg.descTrabalho} (Prazo: ${reg.dataEntregaTrabalho})\n`;
                  }
                  
                  if (reg.nota) texto += `   - Notas Gerais: ${reg.nota}\n`;
              });
          });
      }

      texto += `\n================================================================\n`;
      texto += ` Relatório gerado automaticamente por Life OS Pro v10.1\n`;
      texto += `================================================================\n`;

      const blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `LifeOS_Relatorio_${tipo}_${hojeFormatado}.txt`;
      a.click();
      setModalRelatorioAberto(false);
  };

  const toggleDia = (dia: string) => {
      if (diasOcultos.includes(dia)) { setDiasOcultos(diasOcultos.filter(d => d !== dia)); } 
      else { setDiasOcultos([...diasOcultos, dia]); }
  };

  const toggleTodosDias = () => {
      if (diasOcultos.length > 0) { setDiasOcultos([]); } 
      else { setDiasOcultos(Object.keys(registrosAgrupados)); }
  };

  const calcularStreak = () => {
    const registrosValidos = registros.filter(r => r.realizado === true && r.dataAtividade <= hojeFormatado);
    if (registrosValidos.length === 0) return 0;
    const datasUnicas = [...new Set(registrosValidos.map(r => r.dataAtividade))].sort((a, b) => b.localeCompare(a));
    
    let streak = 0;
    const hojeData = new Date(hojeFormatado + "T00:00:00");
    const primeiraData = new Date(datasUnicas[0] + "T00:00:00");
    
    const diffDiasInicial = Math.floor((hojeData.getTime() - primeiraData.getTime()) / (1000 * 3600 * 24));
    if (diffDiasInicial > 1) return 0; 
    
    let dataEsperada = primeiraData;

    for (let i = 0; i < datasUnicas.length; i++) {
        const dataAtualLoop = new Date(datasUnicas[i] + "T00:00:00");
        const diffDias = Math.floor((dataEsperada.getTime() - dataAtualLoop.getTime()) / (1000 * 3600 * 24));
        if (diffDias === 0) { streak++; dataEsperada.setDate(dataEsperada.getDate() - 1); } else { break; }
    }
    return streak;
  };

  const calcularAguaHoje = () => {
      const regAguaHoje = registros.filter(r => r.categoria === "Hidratação" && r.dataAtividade === hojeFormatado);
      return regAguaHoje.reduce((acc, r) => acc + (r.quantidadeAgua || 0), 0);
  };
  const aguaHoje = calcularAguaHoje();
  const percAgua = Math.min(100, Math.round((aguaHoje / META_AGUA_DIARIA) * 100));

  const gerarDadosGrafico = () => {
    const dados = [];
    for(let i = diasGrafico - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dataStr = getLocalDateStr(d); 
        const regDia = registros.filter(r => r.dataAtividade === dataStr);
        
        const regAns = regDia.filter(r => r.categoria === "Saúde/Crises");
        const ansiedade = regAns.length > 0 ? (regAns.reduce((acc, r) => acc + r.nivelAnsiedade, 0) / regAns.length) : null;
        const sono = regDia.filter(r => r.categoria === "Sono");
        const horas = sono.length > 0 ? (sono.reduce((acc, r) => acc + r.horasSono, 0) / sono.length) : null;
        
        dados.push({ dia: `${d.getDate()}/${d.getMonth()+1}`, Ansiedade: ansiedade ? Number(ansiedade.toFixed(1)) : null, Sono: horas ? Number(horas.toFixed(1)) : null });
    }
    return dados;
  };

  const calcularLifeScore = () => {
      if (registrosDoMes.length === 0) { return { score: 0, status: "Sem Dados", cor: "#64748b", dica: "Inicie seus registros mensais." }; }

      let score = 100;
      let dicas = [];

      const regSaude = registrosDoMes.filter(r => r.categoria === "Saúde/Crises");
      const regTrabalho = registrosDoMes.filter(r => r.categoria === "Trabalho/Plantão");
      
      const ansiedadeMedia = regSaude.length > 0 ? (regSaude.reduce((acc, r) => acc + r.nivelAnsiedade, 0) / regSaude.length) : 0;
      const estresseMedia = regTrabalho.length > 0 ? (regTrabalho.reduce((acc, r) => acc + r.nivelEstresseTrabalho, 0) / regTrabalho.length) : 0;

      if (ansiedadeMedia > 6 || estresseMedia > 6) { score -= 15; dicas.push("Alerta: Estresse/Ansiedade altos"); }
      else if (ansiedadeMedia > 4 || estresseMedia > 4) { score -= 5; }

      const regSono = registrosDoMes.filter(r => r.categoria === "Sono");
      const sonoMedio = regSono.length > 0 ? (regSono.reduce((acc, r) => acc + r.horasSono, 0) / regSono.length) : 0;
      if (regSono.length > 0) {
          if (sonoMedio < 6) { score -= 20; dicas.push("Descanso insuficiente"); }
          else if (sonoMedio >= 7 && sonoMedio <= 9) { score += 5; }
      }

      const regDieta = registrosDoMes.filter(r => r.categoria === "Alimentação");
      if (regDieta.length > 0) {
          const refeicoesPuladas = regDieta.filter(r => r.tamanhoRefeicao === "Omitida/Jejum").length;
          if (refeicoesPuladas > 0) { score -= (refeicoesPuladas * 10); dicas.push("Evite pular refeições"); }
      }

      const regAguaMes = registrosDoMes.filter(r => r.categoria === "Hidratação");
      if (regAguaMes.length > 0) {
          const diasAgua = [...new Set(regAguaMes.map(r => r.dataAtividade))];
          let totalAguaMes = regAguaMes.reduce((acc, r) => acc + r.quantidadeAgua, 0);
          let mediaAguaDiaria = totalAguaMes / diasAgua.length;
          if (mediaAguaDiaria < 2000) { score -= 15; dicas.push("Risco de desidratação"); }
          else if (mediaAguaDiaria >= META_AGUA_DIARIA) { score += 5; }
      }

      const regTreino = registrosDoMes.filter(r => r.categoria === "Treino");
      if (regTreino.length === 0 && registrosDoMes.length > 10) { score -= 15; dicas.push("Falta estímulo de treino"); } 
      else if (regTreino.length > 4) { score += 15; }

      score = Math.max(0, Math.min(100, Math.round(score)));

      if (score >= 80) return { score, status: "Alta Performance", cor: "#10b981", dica: "Anabolismo e rotina em dia!" };
      if (score >= 60) return { score, status: "Atenção Leve", cor: "#f59e0b", dica: dicas.length > 0 ? dicas[0] : "Pequenos ajustes necessários." };
      return { score, status: "Risco de Burnout", cor: "#ef4444", dica: dicas.length > 0 ? dicas.join(" | ") : "Seu corpo pede nutrientes e descanso." };
  };

  const lifeScore = calcularLifeScore();

  const toggleExercicio = (ex: string) => {
      if (exerciciosSelecionados.includes(ex)) { setExerciciosSelecionados(exerciciosSelecionados.filter(e => e !== ex)); } 
      else { setExerciciosSelecionados([...exerciciosSelecionados, ex]); }
  };

  const adicionarNovoExercicio = (e: any) => {
    if (e.key === 'Enter' && novoExercicioText.trim() !== "") {
        e.preventDefault();
        const exercicioFormatado = novoExercicioText.trim();
        if (!bancoExercicios[focoTreino].includes(exercicioFormatado)) {
            setBancoExercicios((prev: any) => ({ ...prev, [focoTreino]: [...prev[focoTreino], exercicioFormatado] }));
        }
        if (!exerciciosSelecionados.includes(exercicioFormatado)) {
            setExerciciosSelecionados([...exerciciosSelecionados, exercicioFormatado]);
        }
        setNovoExercicioText("");
    }
  };

  const adicionarNovoTipoDor = (e: any) => {
      if (e.key === 'Enter' && novoTipoDorText.trim() !== "") {
          e.preventDefault();
          const formato = novoTipoDorText.trim();
          if (!tiposDor.includes(formato)) { setTiposDor([...tiposDor, formato]); }
          setTipoDorSelecionado(formato);
          setNovoTipoDorText("");
      }
  };

  const abrirNovoModal = () => {
    setRegistroEmEdicao(null); setNota(""); setExerciciosSelecionados([]);
    setPressaoArterial(""); setFrequenciaCardiaca(""); setOximetria("");
    setNivelDor(0); setTipoDorSelecionado("Cefaleia"); setLocalDor("");
    setNivelAnsiedade(5);
    setTeveIntercorrencia(false); setDescIntercorrencia(""); setLembreteTrabalho(""); 
    setQualidadeSono("Razoável"); setDespertaresSono(0); setTeveInsonia(false); setAcordouUrinar(false);
    setQuantidadeAgua(250); setHoraAgua(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
    setDisciplinaEstudo(""); setModalidadeAula("Online / EAD"); setTeveTrabalho(false); 
    setDescTrabalho(""); setDataEntregaTrabalho(hojeFormatado);
    setDataAtividade(hojeFormatado); setRealizado(true); setEstaAberto(true);
  };

  const abrirEdicao = (reg: any) => {
    setCategoria(reg.categoria); setHumor(reg.humor); setRealizado(reg.realizado);
    setNota(reg.nota); setDataAtividade(reg.dataAtividade);
    setNivelAnsiedade(reg.nivelAnsiedade || 5); 
    setHorasSono(reg.horasSono || 7); setQualidadeSono(reg.qualidadeSono || "Razoável");
    setDespertaresSono(reg.despertaresSono || 0); setTeveInsonia(reg.teveInsonia || false); setAcordouUrinar(reg.acordouUrinar || false);
    setPressaoArterial(reg.pressaoArterial || ""); setFrequenciaCardiaca(reg.frequenciaCardiaca || ""); setOximetria(reg.oximetria || "");
    setNivelDor(reg.nivelDor || 0); setTipoDorSelecionado(reg.tipoDor || "Cefaleia"); setLocalDor(reg.localDor || "");
    setTipoRefeicao(reg.tipoRefeicao || "Almoço"); setTamanhoRefeicao(reg.tamanhoRefeicao || "Satisfatório");
    setQuantidadeAgua(reg.quantidadeAgua || 250); setHoraAgua(reg.horaAgua || "08:00");
    setFocoTreino(reg.focoTreino || "Peito, Ombro e Tríceps (Push)"); setIntensidadeTreino(reg.intensidadeTreino || "Moderado");
    setHoraInicioTreino(reg.horaInicioTreino || "06:00"); setHoraFimTreino(reg.horaFimTreino || "07:00");
    setExerciciosSelecionados(reg.exerciciosSelecionados || []);
    setHoraEntradaTrabalho(reg.horaEntradaTrabalho || "07:00"); setHoraSaidaTrabalho(reg.horaSaidaTrabalho || "19:00");
    setNivelEstresseTrabalho(reg.nivelEstresseTrabalho || 5);
    setTeveIntercorrencia(reg.teveIntercorrencia || false); setDescIntercorrencia(reg.descIntercorrencia || "");
    setDisciplinaEstudo(reg.disciplinaEstudo || ""); setModalidadeAula(reg.modalidadeAula || "Online / EAD");
    setTeveTrabalho(reg.teveTrabalho || false); setDescTrabalho(reg.descTrabalho || ""); 
    setDataEntregaTrabalho(reg.dataEntregaTrabalho || hojeFormatado);
    setRegistroEmEdicao(reg.id); setEstaAberto(true);
  };

  const salvarRegistro = () => {
    const notaFinal = nota.trim() === "" && tamanhoRefeicao === "Omitida/Jejum" ? "Refeição suprimida/jejum." : nota;
    if (notaFinal.trim() === "" && exerciciosSelecionados.length === 0 && categoria !== "Sono" && categoria !== "Saúde/Crises" && categoria !== "Trabalho/Plantão" && categoria !== "Hidratação" && categoria !== "Estudo/Agenda") return;
    
    const dataAtivDate = new Date(dataAtividade + "T00:00:00");
    const hojeDate = new Date(hojeFormatado + "T00:00:00");
    
    if (dataAtivDate > hojeDate && !registroEmEdicao && categoria !== "Estudo/Agenda") {
        const dFormat = dataAtividade.split('-').reverse().join('/');
        const textoLembrete = `📅 Compromisso: ${categoria} para dia ${dFormat}`;
        setLembretes(prev => [{ id: Date.now() + 1, texto: textoLembrete, feito: false }, ...prev]);
    }

    if (categoria === "Trabalho/Plantão" && lembreteTrabalho.trim() !== "") {
        setLembretes(prev => [{ id: Date.now() + 2, texto: `🏢 Plantão: ${lembreteTrabalho}`, feito: false }, ...prev]);
        setLembreteTrabalho(""); 
    }

    if (categoria === "Estudo/Agenda" && teveTrabalho && descTrabalho.trim() !== "") {
        const dFormatTrabalho = dataEntregaTrabalho.split('-').reverse().join('/');
        const disciplinaTexto = disciplinaEstudo ? ` (${disciplinaEstudo})` : "";
        setLembretes(prev => [{ id: Date.now() + 3, texto: `📚 Entrega: ${descTrabalho}${disciplinaTexto} - Prazo: ${dFormatTrabalho}`, feito: false }, ...prev]);
        setDescTrabalho(""); setTeveTrabalho(false);
    }

    const novo = {
      id: registroEmEdicao || Date.now(), 
      categoria, humor, realizado, nota: notaFinal, dataAtividade,
      disciplinaEstudo: categoria === "Estudo/Agenda" ? disciplinaEstudo : null,
      modalidadeAula: categoria === "Estudo/Agenda" ? modalidadeAula : null,
      teveTrabalho: categoria === "Estudo/Agenda" ? teveTrabalho : null,
      dataEntregaTrabalho: categoria === "Estudo/Agenda" ? dataEntregaTrabalho : null,
      nivelAnsiedade: categoria === "Saúde/Crises" ? nivelAnsiedade : null,
      pressaoArterial: categoria === "Saúde/Crises" ? pressaoArterial : null,
      frequenciaCardiaca: categoria === "Saúde/Crises" ? frequenciaCardiaca : null,
      oximetria: categoria === "Saúde/Crises" ? oximetria : null,
      nivelDor: categoria === "Saúde/Crises" ? nivelDor : null,
      tipoDor: categoria === "Saúde/Crises" && nivelDor > 0 ? tipoDorSelecionado : null,
      localDor: categoria === "Saúde/Crises" ? localDor : null,
      horasSono: categoria === "Sono" ? horasSono : null,
      qualidadeSono: categoria === "Sono" ? qualidadeSono : null,
      despertaresSono: categoria === "Sono" ? despertaresSono : null,
      teveInsonia: categoria === "Sono" ? teveInsonia : null,
      acordouUrinar: categoria === "Sono" ? acordouUrinar : null,
      tipoRefeicao: categoria === "Alimentação" ? tipoRefeicao : null,
      tamanhoRefeicao: categoria === "Alimentação" ? tamanhoRefeicao : null,
      quantidadeAgua: categoria === "Hidratação" ? quantidadeAgua : null,
      horaAgua: categoria === "Hidratação" ? horaAgua : null,
      focoTreino: categoria === "Treino" ? focoTreino : null,
      intensidadeTreino: categoria === "Treino" ? intensidadeTreino : null,
      horaInicioTreino: categoria === "Treino" ? horaInicioTreino : null,
      horaFimTreino: categoria === "Treino" ? horaFimTreino : null,
      exerciciosSelecionados: categoria === "Treino" ? exerciciosSelecionados : [],
      horaEntradaTrabalho: categoria === "Trabalho/Plantão" ? horaEntradaTrabalho : null,
      horaSaidaTrabalho: categoria === "Trabalho/Plantão" ? horaSaidaTrabalho : null,
      nivelEstresseTrabalho: categoria === "Trabalho/Plantão" ? nivelEstresseTrabalho : null,
      teveIntercorrencia: categoria === "Trabalho/Plantão" ? teveIntercorrencia : null,
      descIntercorrencia: categoria === "Trabalho/Plantão" && teveIntercorrencia ? descIntercorrencia : null,
      horaCriacao: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };

    if (registroEmEdicao) {
        setRegistros(registros.map(r => r.id === registroEmEdicao ? novo : r).sort((a, b) => b.dataAtividade.localeCompare(a.dataAtividade)));
    } else {
        setRegistros([novo, ...registros].sort((a, b) => b.dataAtividade.localeCompare(a.dataAtividade)));
    }
    
    setNota(""); setExerciciosSelecionados([]); setEstaAberto(false);
  };

  // TELA DE BLOQUEIO
  if (!carregado) return <div className="min-h-screen bg-[#020617] flex items-center justify-center"><div className="animate-spin text-white text-4xl">⚙️</div></div>;

  if (isLocked) {
      return (
          <main className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
              <div className="absolute top-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
              
              <div className="z-10 flex flex-col items-center bg-black/40 p-10 rounded-[3rem] border border-white/5 shadow-2xl backdrop-blur-xl w-full max-w-sm">
                  <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center border border-blue-500/20 mb-6">
                      <span className="text-3xl">🔒</span>
                  </div>
                  <h1 className="text-3xl font-black italic tracking-tighter uppercase text-white mb-1">Life<span className="text-blue-500">os</span> Pro</h1>
                  <p className="text-[10px] uppercase font-black tracking-widest text-slate-500 mb-8">Acesso Restrito</p>

                  <form onSubmit={tentarLogin} className="w-full flex flex-col gap-4">
                      <input 
                          type="password" 
                          placeholder="Digite seu PIN" 
                          value={pinInput}
                          onChange={(e) => setPinInput(e.target.value)}
                          className={`w-full bg-[#020617] border p-4 rounded-2xl text-center text-xl font-black text-white tracking-widest outline-none transition-all ${erroLogin ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'border-slate-800 focus:border-blue-500'}`}
                          autoFocus
                      />
                      {erroLogin && <p className="text-red-500 text-[10px] font-black uppercase text-center tracking-widest animate-pulse">PIN Incorreto</p>}
                      
                      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-2xl font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-blue-900/40 mt-2">
                          Desbloquear
                      </button>
                  </form>
                  <p className="text-[8px] text-slate-600 uppercase tracking-widest mt-8 text-center">Senha Padrão: 0000<br/>Altere no seu Perfil Médico após o login.</p>
              </div>
          </main>
      );
  }

  return (
    <main className={`min-h-screen transition-colors duration-500 font-sans flex flex-col items-center p-4 md:p-8 ${modoPlantao ? 'bg-[#1e1b4b] text-indigo-100' : 'bg-[#020617] text-slate-200'}`}>
      
      {/* HEADER ATUALIZADO COM BOTÃO DE RELATÓRIO */}
      <header className={`w-full max-w-6xl flex flex-col md:flex-row justify-between items-center py-6 gap-4 border-b mb-8 ${modoPlantao ? 'border-indigo-900/50' : 'border-slate-800/40'}`}>
        <div className="flex items-center gap-6">
            <div>
              <h1 className="text-2xl font-black italic tracking-tighter uppercase">Life<span className="text-blue-500">os</span> Pro</h1>
              <p className="text-[9px] uppercase font-black tracking-[0.3em] opacity-60">Prontuário & Gestão</p>
            </div>
            
            <button onClick={() => setModalPerfilAberto(true)} className="flex items-center gap-3 bg-black/20 border border-white/10 px-4 py-2 rounded-full hover:bg-white/5 transition-all group">
                <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/30 group-hover:bg-blue-500/40">
                    <span className="text-sm">👤</span>
                </div>
                <div className="flex flex-col items-start hidden sm:flex">
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">{perfil.nome || "Meu Perfil"}</span>
                    <span className="text-[8px] font-bold text-slate-500 tracking-widest uppercase">
                        {calcularIdade()} Anos {perfil.tipoSanguineo && `• Sangue ${perfil.tipoSanguineo}`} {calcularIMC() !== "--" && `• IMC ${calcularIMC()}`}
                    </span>
                </div>
            </button>
        </div>
        
        <div className="flex items-center gap-4 flex-wrap justify-end">
           {/* BOTÃO DE RELATÓRIO (NOVO) */}
           <button onClick={() => setModalRelatorioAberto(true)} className="text-[10px] uppercase font-black bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/30 px-3 py-1.5 rounded-lg transition-colors tracking-widest mr-2">
               📄 Exportar Resumo
           </button>

           <button onClick={() => setModoPlantao(!modoPlantao)} className="text-[10px] uppercase font-black opacity-60 hover:opacity-100 tracking-widest mr-2 transition-opacity hidden md:block">
               {modoPlantao ? '☀️ Modo Foco' : '🌙 Modo Plantão'}
           </button>
           <div className="flex gap-4 mr-2">
              <input type="file" ref={fileInputRef} onChange={importarDados} className="hidden" accept=".json" />
              <button onClick={() => fileInputRef.current?.click()} className="text-[8px] uppercase font-black opacity-60 hover:opacity-100 transition-colors tracking-widest">Importar</button>
              <button onClick={exportarDados} className="text-[8px] uppercase font-black opacity-60 hover:opacity-100 transition-colors tracking-widest">Backup</button>
              <button onClick={zerarSistema} className="text-[8px] uppercase font-black text-red-500/70 hover:text-red-400 transition-colors tracking-widest ml-2">Zerar Dados</button>
           </div>
           <input type="month" value={mesSelecionado} onChange={(e) => setMesSelecionado(e.target.value)}
              className="bg-black/20 border border-white/10 rounded-xl py-2 px-4 font-black text-xs uppercase outline-none cursor-pointer hidden sm:block" />
           <button onClick={abrirNovoModal} 
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg transition-all">+ Lançar</button>
        </div>
      </header>

      {/* DASHBOARD TRIPLO */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-black/20 border border-white/5 p-8 rounded-[2.5rem] flex flex-col items-center justify-center shadow-2xl relative backdrop-blur-sm transition-all duration-500">
          <span className="text-[9px] font-black uppercase tracking-widest opacity-50 absolute top-8 left-8">Parâmetro de Realidade</span>
          
          <div className="absolute top-8 right-8 flex items-center gap-1 bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full">
              <span className="text-xs animate-pulse">🔥</span>
              <span className="text-[9px] font-black text-orange-400">{calcularStreak()} Dias</span>
          </div>

          <div className="relative w-36 h-36 flex items-center justify-center mt-6">
             <svg className="w-full h-full transform -rotate-90 transition-all duration-1000">
               <circle cx="72" cy="72" r="65" stroke="currentColor" strokeWidth="12" fill="transparent" className="opacity-10" />
               <circle cx="72" cy="72" r="65" stroke="currentColor" strokeWidth="12" fill="transparent" 
                strokeDasharray={408} strokeDashoffset={408 - (408 * lifeScore.score) / 100}
                strokeLinecap="round" style={{ color: lifeScore.cor, transition: 'stroke-dashoffset 1.5s ease-in-out, color 1s' }} />
             </svg>
             <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-black" style={{ color: lifeScore.cor }}>{lifeScore.score}%</span>
             </div>
          </div>
          <p className="text-[10px] uppercase font-black tracking-widest mt-6 text-center" style={{ color: lifeScore.cor }}>{lifeScore.status}</p>
          <p className="text-[8px] uppercase tracking-widest mt-1 text-center max-w-[80%] leading-relaxed opacity-60 text-white">{lifeScore.dica}</p>
        </div>

        <div className="bg-black/20 border border-white/5 p-8 rounded-[2.5rem] flex flex-col shadow-2xl relative h-[320px] backdrop-blur-sm">
            <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">Não Esquecer</span>
                <button onClick={apagarLembretesFeitos} className="text-[8px] uppercase font-bold opacity-50 hover:opacity-100 hover:text-red-400">Limpar Feitos</button>
            </div>
            <input type="text" placeholder="Digitar lembrete + Enter..." value={novoLembreteText} onChange={(e) => setNovoLembreteText(e.target.value)} onKeyDown={adicionarLembrete}
                className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs mb-4 outline-none focus:border-blue-500 transition-all font-medium" />
            <div className="flex-1 overflow-y-auto space-y-2 no-scrollbar pr-2">
                {lembretes.map(lem => (
                    <div key={lem.id} className="flex items-center gap-3 group">
                        <button onClick={() => toggleLembrete(lem.id)} className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${lem.feito ? 'bg-blue-500 border-blue-500' : 'border-white/20 bg-transparent'}`}>
                            {lem.feito && <span className="text-[10px] text-white">✓</span>}
                        </button>
                        <span className={`text-xs font-medium ${lem.feito ? 'opacity-40 line-through' : 'opacity-90'}`}>{lem.texto}</span>
                    </div>
                ))}
            </div>
        </div>

        <div className="bg-black/20 border border-white/5 p-8 rounded-[2.5rem] flex flex-col shadow-2xl h-[320px] backdrop-blur-sm">
            <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">Ansiedade vs Sono</span>
                <select value={diasGrafico} onChange={(e) => setDiasGrafico(Number(e.target.value))} className="bg-black/40 border border-white/10 text-white text-[8px] font-black uppercase rounded-lg px-2 py-1 outline-none cursor-pointer">
                    <option value={3}>3 Dias</option><option value={7}>7 Dias</option><option value={15}>15 Dias</option><option value={30}>30 Dias</option>
                </select>
            </div>
            
            <div className="flex-1 w-full h-[120px] -ml-4">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={gerarDadosGrafico()}>
                        <XAxis dataKey="dia" stroke="#475569" fontSize={9} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '1rem', fontSize: '10px', color: '#fff' }} itemStyle={{color: '#fff'}} />
                        <Line type="monotone" dataKey="Ansiedade" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} connectNulls />
                        <Line type="monotone" dataKey="Sono" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} connectNulls />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex justify-between text-[9px] font-black uppercase tracking-widest mb-2">
                    <span className="text-cyan-400">💧 Hidratação (Hoje)</span>
                    <span className="text-slate-400">{aguaHoje}ml / {META_AGUA_DIARIA}ml</span>
                </div>
                <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-cyan-500 transition-all duration-1000" style={{ width: `${percAgua}%` }}></div>
                </div>
            </div>
        </div>
      </div>

      {/* FILTROS E BUSCA */}
      <div className="w-full max-w-6xl space-y-4 mb-8">
        <input type="text" placeholder="Pesquisar registros..." value={busca} onChange={(e) => setBusca(e.target.value)}
          className="w-full bg-black/20 border border-white/5 p-5 rounded-2xl text-sm outline-none focus:border-blue-500 transition-all font-medium" />
        
        <div className="flex justify-between items-center">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {["Todos", "Estudo/Agenda", "Trabalho/Plantão", "Treino", "Alimentação", "Hidratação", "Saúde/Crises", "Sono"].map((cat) => (
                <button key={cat} onClick={() => setFiltroCategoria(cat)} 
                className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase border transition-all shrink-0 ${filtroCategoria === cat ? 'bg-white text-black border-white' : 'bg-transparent border-white/10 opacity-60 hover:opacity-100'}`}>
                {cat.split('/')[0]}
                </button>
            ))}
            </div>
            
            {Object.keys(registrosAgrupados).length > 0 && (
                <button onClick={toggleTodosDias} className="text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors whitespace-nowrap hidden sm:block">
                    {diasOcultos.length > 0 ? '▼ Expandir Todos' : '▶ Recolher Todos'}
                </button>
            )}
        </div>
      </div>

      {/* LINHA DO TEMPO */}
      <div className="w-full max-w-6xl mb-20 space-y-8">
        {Object.keys(registrosAgrupados).length === 0 ? (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-[3rem] font-black uppercase text-[10px] tracking-widest opacity-50">Nenhum registro para exibir</div>
        ) : (
            Object.keys(registrosAgrupados).sort((a, b) => b.localeCompare(a)).map(dia => {
                const isOculto = diasOcultos.includes(dia);
                
                return (
                    <div key={dia} className="space-y-4">
                        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => toggleDia(dia)}>
                            <span className="text-[10px] font-black uppercase text-blue-400 tracking-[0.3em] bg-blue-500/10 px-6 py-2 rounded-full flex items-center gap-2 group-hover:bg-blue-500/20 transition-all">
                                {isOculto ? '▶' : '▼'} {new Date(dia + "T12:00:00").toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
                            </span>
                            <div className="h-px flex-1 bg-white/10 group-hover:bg-white/20 transition-colors"></div>
                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">{registrosAgrupados[dia].length} registros</span>
                        </div>
                        
                        {!isOculto && registrosAgrupados[dia].map((reg: any) => (
                            <div key={reg.id} className="bg-black/20 border border-white/5 p-6 rounded-[2.2rem] flex flex-col md:flex-row justify-between group hover:border-white/20 transition-all gap-4 backdrop-blur-sm animate-in fade-in slide-in-from-top-2 duration-300">
                                <div className="flex items-start gap-6">
                                    <div className={`w-1.5 h-full min-h-[40px] rounded-full shrink-0 ${
                                        reg.categoria === 'Saúde/Crises' ? (reg.nivelAnsiedade > 6 ? 'bg-red-500' : 'bg-amber-500') : 
                                        reg.categoria === 'Sono' ? 'bg-indigo-500' : 
                                        reg.categoria === 'Alimentação' ? 'bg-orange-500' : 
                                        reg.categoria === 'Hidratação' ? 'bg-cyan-500' : 
                                        reg.categoria === 'Treino' ? 'bg-purple-500' :
                                        reg.categoria === 'Trabalho/Plantão' ? 'bg-cyan-500' :
                                        reg.categoria === 'Estudo/Agenda' ? 'bg-blue-500' :
                                        reg.realizado ? 'bg-emerald-500' : 'bg-red-500'
                                    }`}></div>
                                    
                                    <div className="space-y-3 w-full">
                                        <div className="flex items-center gap-3 flex-wrap">
                                            <span className="text-[9px] font-black uppercase opacity-60 bg-white/5 px-2 py-0.5 rounded">{reg.categoria}</span>
                                            
                                            <span className="text-[9px] opacity-60 font-mono font-bold">
                                                {reg.categoria === "Treino" && reg.horaInicioTreino && reg.horaFimTreino ? `${reg.horaInicioTreino} às ${reg.horaFimTreino}` :
                                                 reg.categoria === "Trabalho/Plantão" && reg.horaEntradaTrabalho && reg.horaSaidaTrabalho ? `${reg.horaEntradaTrabalho} às ${reg.horaSaidaTrabalho}` :
                                                 reg.categoria === "Hidratação" && reg.horaAgua ? reg.horaAgua :
                                                 reg.horaCriacao}
                                            </span>
                                            
                                            {reg.categoria === "Estudo/Agenda" && (
                                                <>
                                                    <span className="text-[9px] font-black uppercase text-blue-400 border border-blue-500/30 px-2 py-0.5 rounded-full bg-blue-500/10">
                                                        {reg.modalidadeAula === 'Online / EAD' ? '💻' : reg.modalidadeAula === 'Presencial' ? '🏫' : '📚'} {reg.modalidadeAula}
                                                    </span>
                                                    {reg.disciplinaEstudo && <span className="text-[9px] font-black uppercase text-blue-400 border border-blue-500/30 px-2 py-0.5 rounded-full">{reg.disciplinaEstudo}</span>}
                                                    {reg.teveTrabalho && <span className="text-[9px] font-black uppercase text-yellow-400 border border-yellow-500/30 bg-yellow-500/10 px-2 py-0.5 rounded-full animate-pulse">⚠️ Projeto Pendente</span>}
                                                </>
                                            )}

                                            {reg.categoria === "Trabalho/Plantão" && (
                                                <>
                                                    <span className="text-[9px] font-black uppercase text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded-full">Estresse: {reg.nivelEstresseTrabalho}/10</span>
                                                    {reg.teveIntercorrencia && <span className="text-[9px] font-black uppercase text-red-500 border border-red-500/30 bg-red-500/10 px-2 py-0.5 rounded-full animate-pulse">⚠️ Intercorrência</span>}
                                                </>
                                            )}

                                            {reg.categoria === "Saúde/Crises" && (
                                                <>
                                                    {reg.pressaoArterial && <span className="text-[9px] font-black uppercase text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full">🩸 PA: {reg.pressaoArterial}</span>}
                                                    {reg.frequenciaCardiaca && <span className="text-[9px] font-black uppercase text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full">💓 {reg.frequenciaCardiaca} BPM</span>}
                                                    {reg.oximetria && <span className="text-[9px] font-black uppercase text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full">🫁 {reg.oximetria}% SpO2</span>}
                                                    <span className="text-[9px] font-black uppercase text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full">Ansiedade: {reg.nivelAnsiedade}/10</span>
                                                    {reg.nivelDor > 0 && (
                                                        <span className="text-[9px] font-black uppercase text-orange-400 border border-orange-500/30 px-2 py-0.5 rounded-full">
                                                            Dor: {reg.nivelDor}/10 {reg.tipoDor ? `[${reg.tipoDor}]` : ''} {reg.localDor && `(${reg.localDor})`}
                                                        </span>
                                                    )}
                                                </>
                                            )}

                                            {reg.categoria === "Treino" && <span className="text-[9px] font-black uppercase text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded-full">{reg.focoTreino} • {reg.intensidadeTreino}</span>}
                                            
                                            {reg.categoria === "Sono" && (
                                                <>
                                                    <span className="text-[9px] font-black uppercase text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded-full">{reg.horasSono}h Dormidas</span>
                                                    <span className={`text-[9px] font-black uppercase border px-2 py-0.5 rounded-full ${reg.qualidadeSono === 'Revigorante' ? 'text-emerald-400 border-emerald-500/30' : reg.qualidadeSono === 'Razoável' ? 'text-blue-400 border-blue-500/30' : 'text-red-400 border-red-500/30'}`}>{reg.qualidadeSono}</span>
                                                    {reg.despertaresSono > 0 && <span className="text-[9px] font-black uppercase text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full">{reg.despertaresSono} Despertares</span>}
                                                    {reg.teveInsonia && <span className="text-[9px] font-black uppercase text-red-500 border border-red-500/30 bg-red-500/10 px-2 py-0.5 rounded-full">⚠️ Insônia</span>}
                                                    {reg.acordouUrinar && <span className="text-[9px] font-black uppercase text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded-full">💧 Nictúria</span>}
                                                </>
                                            )}

                                            {reg.categoria === "Hidratação" && (
                                                <span className="text-[10px] font-black uppercase text-cyan-400 border border-cyan-500/30 px-3 py-0.5 rounded-full bg-cyan-500/10">💧 {reg.quantidadeAgua} ml</span>
                                            )}

                                            {reg.categoria === "Alimentação" && <span className={`text-[9px] font-black uppercase border px-2 py-0.5 rounded-full ${reg.tamanhoRefeicao === "Leve/Pouco" ? "text-amber-400 border-amber-500/30" : reg.tamanhoRefeicao === "Satisfatório" ? "text-blue-400 border-blue-500/30" : reg.tamanhoRefeicao === "Omitida/Jejum" ? "text-red-400 border-red-500/30" : "text-orange-400 border-orange-500/30"}`}>{reg.tipoRefeicao} • {reg.tamanhoRefeicao}</span>}
                                            
                                            {reg.humor !== "Estável" && reg.categoria !== "Hidratação" && <span className="text-[9px] font-black uppercase text-amber-500">{reg.humor}</span>}
                                        </div>

                                        {reg.categoria === "Trabalho/Plantão" && reg.teveIntercorrencia && reg.descIntercorrencia && (
                                            <div className="bg-red-500/10 border-l-2 border-red-500 p-3 mt-2 rounded">
                                                <p className="text-xs text-red-200 font-medium">🚨 Relato: {reg.descIntercorrencia}</p>
                                            </div>
                                        )}

                                        {reg.categoria === "Treino" && reg.exerciciosSelecionados && reg.exerciciosSelecionados.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {reg.exerciciosSelecionados.map((ex: string, i: number) => (
                                                    <span key={i} className="text-[10px] bg-purple-500/10 text-purple-300 px-2 py-1 rounded border border-purple-500/20">{ex}</span>
                                                ))}
                                            </div>
                                        )}

                                        {reg.nota && <p className="text-sm font-semibold tracking-tight leading-relaxed opacity-90 whitespace-pre-wrap">{reg.nota}</p>}
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-4 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all self-end md:self-center pr-4 mt-4 md:mt-0">
                                    <button onClick={() => abrirEdicao(reg)} className="text-[9px] font-black text-blue-400 hover:text-blue-300 uppercase px-2 py-1 bg-blue-500/10 rounded">Editar</button>
                                    <button onClick={() => setRegistros(registros.filter(r => r.id !== reg.id))} className="text-[9px] font-black text-red-400 hover:text-red-300 uppercase px-2 py-1 bg-red-500/10 rounded">Apagar</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )
            })
        )}
      </div>

      {/* FOOTER - AUTORIA */}
      <footer className="w-full max-w-6xl mt-8 py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 opacity-40 hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-2">
              <span className="text-xl">⚡</span>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Life<span className="text-blue-500">OS</span> v10.1
              </p>
          </div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-400 text-center md:text-right leading-relaxed">
              Desenvolvido por Celso Junior<br/>
              <span className="text-slate-500 text-[8px]">Técnico de Enfermagem & ADS (Uniasselvi) • 2026</span>
          </p>
      </footer>

      {/* ========================================================= */}
      {/* MODAL DE RELATÓRIOS CLINICOS (NOVO!) */}
      {/* ========================================================= */}
      {modalRelatorioAberto && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 z-[70]">
              <div className="bg-[#0f172a] border border-slate-800 p-8 rounded-[3rem] w-full max-w-sm relative shadow-2xl animate-in zoom-in-95 duration-200">
                  <button onClick={() => setModalRelatorioAberto(false)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors">✕</button>
                  
                  <div className="flex flex-col items-center mb-8">
                      <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center border border-blue-500/20 mb-4">
                          <span className="text-3xl">📄</span>
                      </div>
                      <h2 className="text-2xl font-black text-white tracking-tighter uppercase text-center italic">Gerar Relatório</h2>
                      <p className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">Exportação de Dados Clínicos</p>
                  </div>

                  <div className="space-y-4">
                      <button onClick={() => baixarRelatorio('diario')} className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl font-black uppercase tracking-widest transition-all border border-slate-700">
                          Resumo de Hoje
                      </button>
                      <button onClick={() => baixarRelatorio('mensal')} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-2xl font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-900/40">
                          Relatório do Mês
                      </button>
                      <p className="text-[8px] text-slate-500 italic text-center mt-4">
                          * O arquivo será salvo em formato .txt estruturado,<br/>pronto para impressão ou leitura médica.
                      </p>
                  </div>
              </div>
          </div>
      )}

      {/* ========================================================= */}
      {/* MODAL MESTRE: LANÇAMENTOS */}
      {/* ========================================================= */}
      {estaAberto && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 z-50">
          <div className="bg-[#0f172a] border border-slate-800 p-8 rounded-[3rem] w-full max-w-2xl relative shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto no-scrollbar">
            <button onClick={() => setEstaAberto(false)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors">✕</button>
            <h2 className="text-2xl font-black mb-8 text-white tracking-tighter uppercase text-center italic">
              {registroEmEdicao ? "Atualizar Dados" : "Novo Lançamento"}
            </h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl flex flex-col items-center">
                    <label className="text-[8px] uppercase font-black text-slate-500 mb-1">Data</label>
                    <input type="date" value={dataAtividade} onChange={(e) => setDataAtividade(e.target.value)} className="bg-transparent text-white font-black text-xs outline-none text-center w-full cursor-pointer" />
                </div>
                <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="bg-slate-900 border border-slate-800 p-4 rounded-2xl text-white text-[10px] font-black uppercase outline-none focus:border-blue-500 cursor-pointer">
                  <option>Estudo/Agenda</option><option>Trabalho/Plantão</option><option>Diário Pessoal</option><option>Treino</option><option>Alimentação</option><option>Hidratação</option><option>Saúde/Crises</option><option>Sono</option>
                </select>
              </div>

              {categoria === "Estudo/Agenda" && (
                  <div className="bg-blue-500/5 border border-blue-500/20 p-5 rounded-2xl space-y-5">
                      <div className="flex flex-col gap-2">
                          <label className="text-[9px] uppercase font-black text-blue-400 tracking-widest">Disciplina / Matéria</label>
                          <input type="text" value={disciplinaEstudo} onChange={(e) => setDisciplinaEstudo(e.target.value)} placeholder="Ex: Engenharia de Software..." className="bg-[#020617] border border-slate-800 p-3 rounded-xl text-white font-bold text-xs outline-none focus:border-blue-500 transition-colors w-full placeholder:text-slate-600" />
                      </div>

                      <div className="flex flex-col gap-2 mt-2">
                          <label className="text-[9px] uppercase font-black text-blue-400 tracking-widest mb-1 text-center">Modalidade de Estudo</label>
                          <div className="grid grid-cols-3 gap-2">
                              <button onClick={() => setModalidadeAula("Online / EAD")} className={`py-2 rounded-lg text-[10px] uppercase font-black transition-all ${modalidadeAula === 'Online / EAD' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>💻 Online</button>
                              <button onClick={() => setModalidadeAula("Presencial")} className={`py-2 rounded-lg text-[10px] uppercase font-black transition-all ${modalidadeAula === 'Presencial' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>🏫 Presencial</button>
                              <button onClick={() => setModalidadeAula("Estudo Solo")} className={`py-2 rounded-lg text-[10px] uppercase font-black transition-all ${modalidadeAula === 'Estudo Solo' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>📚 Estudo Solo</button>
                          </div>
                      </div>

                      <div className={`p-4 rounded-xl border transition-all ${teveTrabalho ? 'bg-yellow-500/10 border-yellow-500/30' : 'bg-black/20 border-white/5'}`}>
                          <div className="flex justify-between items-center">
                              <label className="text-[9px] uppercase font-black text-slate-300 tracking-widest">Tem Trabalho / Projeto pendente?</label>
                              <button onClick={() => setTeveTrabalho(!teveTrabalho)} className={`w-10 h-5 rounded-full relative transition-colors ${teveTrabalho ? 'bg-yellow-500' : 'bg-slate-700'}`}>
                                  <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${teveTrabalho ? 'right-0.5' : 'left-0.5'}`}></div>
                              </button>
                          </div>
                          
                          {teveTrabalho && (
                              <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-2">
                                  <input type="text" value={descTrabalho} onChange={(e) => setDescTrabalho(e.target.value)} placeholder="O que precisa ser entregue? (Ex: Fazer a API em Node.js)" className="w-full bg-[#020617] border border-yellow-500/30 p-3 rounded-xl text-white text-xs outline-none font-medium placeholder:text-yellow-500/50" />
                                  <div className="flex items-center gap-4 bg-[#020617] p-3 rounded-xl border border-yellow-500/30">
                                      <label className="text-[8px] uppercase font-black text-yellow-500 tracking-widest">Data Limite:</label>
                                      <input type="date" value={dataEntregaTrabalho} onChange={(e) => setDataEntregaTrabalho(e.target.value)} className="bg-transparent text-white font-black text-xs outline-none cursor-pointer flex-1" />
                                  </div>
                                  <p className="text-[8px] text-yellow-500/70 italic text-center">* O sistema criará um Lembrete automático na sua tela principal para esta entrega.</p>
                              </div>
                          )}
                      </div>
                  </div>
              )}

              {categoria === "Hidratação" && (
                  <div className="bg-cyan-500/5 border border-cyan-500/20 p-5 rounded-2xl space-y-5">
                      <div className="flex justify-center mb-2">
                          <div className="bg-[#020617] border border-slate-800 p-3 rounded-xl flex flex-col items-center w-1/2">
                              <label className="text-[8px] uppercase font-black text-cyan-500 tracking-widest mb-1">Hora do Consumo</label>
                              <input type="time" value={horaAgua} onChange={(e) => setHoraAgua(e.target.value)} className="bg-transparent text-white font-black text-sm outline-none text-center w-full" />
                          </div>
                      </div>

                      <div className="flex flex-col gap-2 mt-2">
                          <label className="text-[9px] uppercase font-black text-cyan-400 tracking-widest mb-1 text-center">Volume Ingerido (ml)</label>
                          <div className="grid grid-cols-4 gap-2">
                              <button onClick={() => setQuantidadeAgua(200)} className={`py-3 rounded-xl text-[10px] font-black transition-all ${quantidadeAgua === 200 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-800'}`}>💧 200</button>
                              <button onClick={() => setQuantidadeAgua(300)} className={`py-3 rounded-xl text-[10px] font-black transition-all ${quantidadeAgua === 300 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-800'}`}>🚰 300</button>
                              <button onClick={() => setQuantidadeAgua(500)} className={`py-3 rounded-xl text-[10px] font-black transition-all ${quantidadeAgua === 500 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-800'}`}>🥤 500</button>
                              <button onClick={() => setQuantidadeAgua(1000)} className={`py-3 rounded-xl text-[10px] font-black transition-all ${quantidadeAgua === 1000 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-800'}`}>🧊 1000</button>
                          </div>
                      </div>
                      
                      <div className="flex items-center gap-4 mt-2">
                          <label className="text-[8px] uppercase font-black text-slate-400 tracking-widest whitespace-nowrap">Volume Customizado:</label>
                          <input type="number" value={quantidadeAgua} onChange={(e) => setQuantidadeAgua(Number(e.target.value))} className="bg-[#020617] border border-slate-800 text-white font-black p-3 rounded-xl text-xs outline-none w-full focus:border-cyan-500" placeholder="Ex: 400" />
                      </div>
                  </div>
              )}

              {categoria === "Trabalho/Plantão" && (
                  <div className="bg-cyan-500/5 border border-cyan-500/20 p-5 rounded-2xl space-y-5">
                      <div className="flex gap-4">
                          <div className="flex-1 bg-[#020617] border border-slate-800 p-3 rounded-xl flex flex-col items-center">
                              <label className="text-[8px] uppercase font-black text-cyan-500 tracking-widest mb-1">Entrada</label>
                              <input type="time" value={horaEntradaTrabalho} onChange={(e) => setHoraEntradaTrabalho(e.target.value)} className="bg-transparent text-white font-black text-xs outline-none text-center w-full" />
                          </div>
                          <div className="flex-1 bg-[#020617] border border-slate-800 p-3 rounded-xl flex flex-col items-center">
                              <label className="text-[8px] uppercase font-black text-cyan-500 tracking-widest mb-1">Saída</label>
                              <input type="time" value={horaSaidaTrabalho} onChange={(e) => setHoraSaidaTrabalho(e.target.value)} className="bg-transparent text-white font-black text-xs outline-none text-center w-full" />
                          </div>
                      </div>

                      <div className="flex flex-col gap-2">
                          <div className="flex justify-between items-center mb-1">
                              <label className="text-[9px] uppercase font-black text-cyan-400 tracking-widest">Nível de Estresse do Turno</label>
                              <span className="text-white font-black">{nivelEstresseTrabalho} / 10</span>
                          </div>
                          <input type="range" min="0" max="10" value={nivelEstresseTrabalho} onChange={(e) => setNivelEstresseTrabalho(Number(e.target.value))} className="w-full accent-cyan-500 cursor-pointer" />
                      </div>

                      <div className={`p-4 rounded-xl border transition-all ${teveIntercorrencia ? 'bg-red-500/10 border-red-500/30' : 'bg-black/20 border-white/5'}`}>
                          <div className="flex justify-between items-center">
                              <label className="text-[9px] uppercase font-black text-slate-300 tracking-widest">Houve intercorrência/problema?</label>
                              <button onClick={() => setTeveIntercorrencia(!teveIntercorrencia)} className={`w-10 h-5 rounded-full relative transition-colors ${teveIntercorrencia ? 'bg-red-500' : 'bg-slate-700'}`}>
                                  <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${teveIntercorrencia ? 'right-0.5' : 'left-0.5'}`}></div>
                              </button>
                          </div>
                          {teveIntercorrencia && (
                              <textarea value={descIntercorrencia} onChange={(e) => setDescIntercorrencia(e.target.value)} className="w-full bg-[#020617] border border-red-500/30 p-3 rounded-xl text-white text-xs outline-none font-medium mt-3 h-20 placeholder:text-red-500/50" placeholder="Descreva o problema ou paciente..."></textarea>
                          )}
                      </div>

                      <div className="flex flex-col gap-2">
                          <label className="text-[9px] uppercase font-black text-yellow-400 tracking-widest">Lembrete para amanhã (Opcional)</label>
                          <input type="text" value={lembreteTrabalho} onChange={(e) => setLembreteTrabalho(e.target.value)} placeholder="Ex: Cobrar medicação, avisar setor..." className="bg-[#020617] border border-slate-800 p-3 rounded-xl text-white font-medium text-xs outline-none focus:border-yellow-500 transition-colors w-full placeholder:text-slate-600" />
                          <span className="text-[8px] text-slate-500 italic">* Este lembrete irá automaticamente para o seu quadro 'Não Esquecer'.</span>
                      </div>
                  </div>
              )}

              {categoria === "Saúde/Crises" && (
                  <div className="bg-red-500/5 border border-red-500/20 p-5 rounded-2xl space-y-5">
                      <div className="flex flex-col gap-2">
                          <span className="text-[9px] uppercase font-black text-red-400 tracking-widest text-center">Sinais Vitais</span>
                          <div className="grid grid-cols-3 gap-3">
                              <div className="bg-[#020617] border border-slate-800 p-3 rounded-xl flex flex-col items-center">
                                  <label className="text-[8px] text-red-500 font-black uppercase mb-1">PA (mmHg)</label>
                                  <input type="text" placeholder="120/80" value={pressaoArterial} onChange={(e)=>setPressaoArterial(e.target.value)} className="bg-transparent text-white font-bold text-xs outline-none text-center w-full placeholder:text-slate-700" />
                              </div>
                              <div className="bg-[#020617] border border-slate-800 p-3 rounded-xl flex flex-col items-center">
                                  <label className="text-[8px] text-red-500 font-black uppercase mb-1">Cardíaco (BPM)</label>
                                  <input type="number" placeholder="75" value={frequenciaCardiaca} onChange={(e)=>setFrequenciaCardiaca(e.target.value)} className="bg-transparent text-white font-bold text-xs outline-none text-center w-full placeholder:text-slate-700" />
                              </div>
                              <div className="bg-[#020617] border border-slate-800 p-3 rounded-xl flex flex-col items-center">
                                  <label className="text-[8px] text-red-500 font-black uppercase mb-1">SpO2 (%)</label>
                                  <input type="number" placeholder="98" value={oximetria} onChange={(e)=>setOximetria(e.target.value)} className="bg-transparent text-white font-bold text-xs outline-none text-center w-full placeholder:text-slate-700" />
                              </div>
                          </div>
                      </div>

                      <div className="flex flex-col gap-3 bg-black/20 p-4 rounded-xl border border-white/5">
                          <div className="flex justify-between items-center">
                              <label className="text-[9px] uppercase font-black text-orange-400 tracking-widest">Escala de Dor</label>
                              <span className="text-white font-black">{nivelDor} / 10</span>
                          </div>
                          <input type="range" min="0" max="10" value={nivelDor} onChange={(e) => setNivelDor(Number(e.target.value))} className="w-full accent-orange-500 cursor-pointer" />
                          
                          {nivelDor > 0 && (
                              <div className="flex flex-col md:flex-row gap-3 mt-2">
                                  <select value={tipoDorSelecionado} onChange={(e) => setTipoDorSelecionado(e.target.value)} className="bg-[#020617] border border-slate-800 p-3 rounded-xl text-white font-black text-xs uppercase outline-none cursor-pointer flex-1">
                                      {tiposDor.map(t => <option key={t}>{t}</option>)}
                                  </select>
                                  <input type="text" placeholder="+ Novo Tipo (Enter)" value={novoTipoDorText} onChange={(e) => setNovoTipoDorText(e.target.value)} onKeyDown={adicionarNovoTipoDor} className="bg-[#020617] border border-dashed border-slate-600 p-3 rounded-xl text-white font-bold text-xs outline-none focus:border-orange-500 placeholder:text-slate-500 w-full md:w-32" />
                              </div>
                          )}
                          {nivelDor > 0 && (
                              <input type="text" placeholder="Local da dor (ex: Lombar, Joelho Direito)..." value={localDor} onChange={(e) => setLocalDor(e.target.value)} className="bg-[#020617] border border-slate-800 p-3 rounded-xl text-white font-medium text-xs outline-none w-full placeholder:text-slate-600 mt-1" />
                          )}
                      </div>

                      <div className="flex flex-col gap-2">
                          <div className="flex justify-between items-center mb-1">
                              <label className="text-[9px] uppercase font-black text-red-400 tracking-widest">Nível de Crise/Ansiedade</label>
                              <span className="text-white font-black">{nivelAnsiedade} / 10</span>
                          </div>
                          <input type="range" min="1" max="10" value={nivelAnsiedade} onChange={(e) => setNivelAnsiedade(Number(e.target.value))} className="w-full accent-red-500 cursor-pointer" />
                      </div>
                  </div>
              )}

              {categoria === "Treino" && (
                  <div className="bg-purple-500/5 border border-purple-500/20 p-5 rounded-2xl space-y-4">
                      <div className="flex gap-4">
                          <div className="flex-1 bg-[#020617] border border-slate-800 p-3 rounded-xl flex flex-col items-center">
                              <label className="text-[8px] uppercase font-black text-purple-500 tracking-widest mb-1">Início</label>
                              <input type="time" value={horaInicioTreino} onChange={(e) => setHoraInicioTreino(e.target.value)} className="bg-transparent text-white font-black text-xs outline-none text-center w-full" />
                          </div>
                          <div className="flex-1 bg-[#020617] border border-slate-800 p-3 rounded-xl flex flex-col items-center">
                              <label className="text-[8px] uppercase font-black text-purple-500 tracking-widest mb-1">Término</label>
                              <input type="time" value={horaFimTreino} onChange={(e) => setHoraFimTreino(e.target.value)} className="bg-transparent text-white font-black text-xs outline-none text-center w-full" />
                          </div>
                      </div>

                      <div className="flex flex-col gap-2">
                          <label className="text-[9px] uppercase font-black text-purple-400 tracking-widest">Foco Muscular</label>
                          <select value={focoTreino} onChange={(e) => { setFocoTreino(e.target.value); setExerciciosSelecionados([]); }} className="bg-[#020617] border border-slate-800 text-white font-black p-3 rounded-xl text-[10px] uppercase outline-none cursor-pointer">
                              {Object.keys(bancoExercicios).map(k => <option key={k}>{k}</option>)}
                          </select>
                      </div>

                      <div className="flex flex-col gap-2 mt-4 bg-black/40 p-4 rounded-xl border border-white/5">
                          <label className="text-[8px] uppercase font-black text-slate-400 tracking-widest mb-2">Seus Exercícios (Clique para adicionar)</label>
                          <div className="flex flex-wrap gap-2 items-center">
                              {bancoExercicios[focoTreino]?.map((ex: string) => (
                                  <button key={ex} onClick={() => toggleExercicio(ex)} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border ${exerciciosSelecionados.includes(ex) ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-500/20' : 'bg-slate-800/50 text-slate-400 border-slate-700 hover:bg-slate-800'}`}>
                                      {exerciciosSelecionados.includes(ex) ? `✓ ${ex}` : ex}
                                  </button>
                              ))}
                              
                              <input type="text" placeholder="+ Adicionar Novo..." value={novoExercicioText} onChange={(e) => setNovoExercicioText(e.target.value)} onKeyDown={adicionarNovoExercicio}
                                  className="px-3 py-1.5 rounded-lg text-[10px] font-bold bg-[#020617] border border-dashed border-slate-600 text-white outline-none w-32 focus:border-purple-500 focus:w-40 transition-all placeholder:text-slate-500" />
                          </div>
                      </div>

                      <div className="flex flex-col gap-2 mt-2">
                          <label className="text-[9px] uppercase font-black text-purple-400 tracking-widest mb-1 text-center">Intensidade do Treino</label>
                          <div className="grid grid-cols-3 gap-2">
                              <button onClick={() => setIntensidadeTreino("Leve/Regenerativo")} className={`py-2 rounded-lg text-[9px] uppercase font-black transition-all ${intensidadeTreino === 'Leve/Regenerativo' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>Leve</button>
                              <button onClick={() => setIntensidadeTreino("Moderado")} className={`py-2 rounded-lg text-[9px] uppercase font-black transition-all ${intensidadeTreino === 'Moderado' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>Moderado</button>
                              <button onClick={() => setIntensidadeTreino("Até a Falha")} className={`py-2 rounded-lg text-[9px] uppercase font-black transition-all ${intensidadeTreino === 'Até a Falha' ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>Falha Máxima</button>
                          </div>
                      </div>
                  </div>
              )}

              {categoria === "Alimentação" && (
                  <div className="bg-orange-500/5 border border-orange-500/20 p-5 rounded-2xl space-y-4">
                      <div className="flex justify-between items-center">
                          <label className="text-[9px] uppercase font-black text-orange-500 tracking-widest">Refeição</label>
                          <select value={tipoRefeicao} onChange={(e) => setTipoRefeicao(e.target.value)} className="bg-[#020617] border border-slate-800 text-white font-black p-2 rounded-lg text-[10px] uppercase outline-none cursor-pointer">
                              <option>Café da Manhã</option><option>Almoço</option><option>Lanche</option><option>Jantar</option>
                          </select>
                      </div>
                      <div className="flex flex-col gap-2 mt-2">
                          <label className="text-[9px] uppercase font-black text-orange-500 tracking-widest mb-1 text-center">Registro de Ingestão</label>
                          <div className="grid grid-cols-2 gap-2">
                              <button onClick={() => setTamanhoRefeicao("Leve/Pouco")} className={`py-2 rounded-lg text-[10px] uppercase font-black transition-all ${tamanhoRefeicao === 'Leve/Pouco' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>Pouco / Leve</button>
                              <button onClick={() => setTamanhoRefeicao("Satisfatório")} className={`py-2 rounded-lg text-[10px] uppercase font-black transition-all ${tamanhoRefeicao === 'Satisfatório' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>Satisfatório</button>
                              <button onClick={() => setTamanhoRefeicao("Exagerei")} className={`py-2 rounded-lg text-[10px] uppercase font-black transition-all ${tamanhoRefeicao === 'Exagerei' ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>Exagerei</button>
                              <button onClick={() => setTamanhoRefeicao("Omitida/Jejum")} className={`py-2 rounded-lg text-[10px] uppercase font-black transition-all ${tamanhoRefeicao === 'Omitida/Jejum' ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>Omitida / Jejum</button>
                          </div>
                      </div>
                  </div>
              )}

              {categoria === "Sono" && (
                  <div className="bg-indigo-500/5 border border-indigo-500/20 p-5 rounded-2xl space-y-5">
                      <div className="flex gap-4">
                          <div className="flex-1 bg-[#020617] border border-slate-800 p-3 rounded-xl flex items-center justify-between">
                              <label className="text-[8px] uppercase font-black text-indigo-400 tracking-widest">Horas</label>
                              <input type="number" min="0" max="24" value={horasSono} onChange={(e) => setHorasSono(Number(e.target.value))} className="bg-transparent text-white font-black text-sm outline-none text-right w-12" />
                          </div>
                          <div className="flex-1 bg-[#020617] border border-slate-800 p-3 rounded-xl flex items-center justify-between">
                              <label className="text-[8px] uppercase font-black text-indigo-400 tracking-widest">Acordou (Vezes)</label>
                              <input type="number" min="0" max="20" value={despertaresSono} onChange={(e) => setDespertaresSono(Number(e.target.value))} className="bg-transparent text-white font-black text-sm outline-none text-right w-12" />
                          </div>
                      </div>

                      <div className="flex flex-col gap-2 mt-2">
                          <label className="text-[9px] uppercase font-black text-indigo-400 tracking-widest mb-1 text-center">Qualidade do Sono</label>
                          <div className="grid grid-cols-3 gap-2">
                              <button onClick={() => setQualidadeSono("Revigorante")} className={`py-2 rounded-lg text-[9px] uppercase font-black transition-all ${qualidadeSono === 'Revigorante' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>Revigorante</button>
                              <button onClick={() => setQualidadeSono("Razoável")} className={`py-2 rounded-lg text-[9px] uppercase font-black transition-all ${qualidadeSono === 'Razoável' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>Razoável</button>
                              <button onClick={() => setQualidadeSono("Exausto")} className={`py-2 rounded-lg text-[9px] uppercase font-black transition-all ${qualidadeSono === 'Exausto' ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'bg-slate-800/50 text-slate-500 border border-slate-700/50 hover:bg-slate-800'}`}>Não Dormi</button>
                          </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                          <div className={`p-3 rounded-xl border transition-all flex justify-between items-center ${teveInsonia ? 'bg-red-500/10 border-red-500/30' : 'bg-black/20 border-white/5'}`}>
                              <label className="text-[8px] uppercase font-black text-slate-300 tracking-widest">Insônia?</label>
                              <button onClick={() => setTeveInsonia(!teveInsonia)} className={`w-8 h-4 rounded-full relative transition-colors ${teveInsonia ? 'bg-red-500' : 'bg-slate-700'}`}>
                                  <div className={`w-3 h-3 bg-white rounded-full absolute top-0.5 transition-all ${teveInsonia ? 'right-0.5' : 'left-0.5'}`}></div>
                              </button>
                          </div>
                          <div className={`p-3 rounded-xl border transition-all flex justify-between items-center ${acordouUrinar ? 'bg-cyan-500/10 border-cyan-500/30' : 'bg-black/20 border-white/5'}`}>
                              <label className="text-[8px] uppercase font-black text-slate-300 tracking-widest">Nictúria?</label>
                              <button onClick={() => setAcordouUrinar(!acordouUrinar)} className={`w-8 h-4 rounded-full relative transition-colors ${acordouUrinar ? 'bg-cyan-500' : 'bg-slate-700'}`}>
                                  <div className={`w-3 h-3 bg-white rounded-full absolute top-0.5 transition-all ${acordouUrinar ? 'right-0.5' : 'left-0.5'}`}></div>
                              </button>
                          </div>
                      </div>
                  </div>
              )}

              <select value={humor} onChange={(e) => setHumor(e.target.value)} className="w-full bg-slate-900 border border-slate-800 p-4 rounded-2xl text-white text-[10px] font-black uppercase outline-none focus:border-blue-500 cursor-pointer">
                <option>Humor Atual: Estável</option>
                <option>Humor Atual: Ansioso / Tenso</option>
                <option>Humor Atual: Produtivo</option>
                <option>Humor Atual: Cansado / Exausto</option>
              </select>

              <textarea value={nota} onChange={(e) => setNota(e.target.value)} className="w-full bg-slate-900 border border-slate-800 p-6 rounded-3xl text-white h-24 resize-none text-sm outline-none font-medium" 
                placeholder={
                    categoria === "Trabalho/Plantão" ? "Anotações extras sobre o plantão..." :
                    categoria === "Estudo/Agenda" ? "Resumo do que foi estudado ou do que é o projeto..." :
                    categoria === "Treino" ? "Anotações extras (ex: aumentei 2kg no supino hoje...)" :
                    categoria === "Alimentação" ? "Detalhes da refeição (Deixe vazio se foi Omitida/Jejum)..." :
                    categoria === "Saúde/Crises" ? "Notas médicas adicionais ou o que engatilhou isso?" : 
                    categoria === "Hidratação" ? "Anotações extras..." : 
                    "Escreva os detalhes..."
                }></textarea>

              {categoria !== "Hidratação" && (
                  <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 flex justify-between items-center">
                      <span className="text-[9px] uppercase font-black text-slate-500 tracking-widest">Status da Atividade:</span>
                      <button onClick={() => setRealizado(!realizado)} className={`py-2 px-6 rounded-xl text-[9px] font-black uppercase transition-all border ${realizado ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-red-500/10 text-red-500 border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]'}`}>
                          {realizado ? '✓ Realizado' : '✕ Pendente'}
                      </button>
                  </div>
              )}

              <button onClick={salvarRegistro} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-[1.5rem] font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-blue-900/40">
                {registroEmEdicao ? "Atualizar Sistema" : "Lançar Registro"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL DE PERFIL / ANAMNESE */}
      {/* ========================================================= */}
      {modalPerfilAberto && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 z-[60]">
              <div className="bg-[#0f172a] border border-slate-800 p-8 rounded-[3rem] w-full max-w-lg relative shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto no-scrollbar">
                  <button onClick={() => setModalPerfilAberto(false)} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors">✕</button>
                  
                  <div className="flex flex-col items-center mb-8">
                      <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center border border-blue-500/20 mb-4">
                          <span className="text-3xl">👤</span>
                      </div>
                      <h2 className="text-2xl font-black text-white tracking-tighter uppercase text-center italic">Ficha Médica</h2>
                      <p className="text-[10px] uppercase tracking-widest text-slate-500">Cadastro de Usuário</p>
                  </div>

                  <div className="space-y-4">
                      <div className="flex flex-col gap-2">
                          <label className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Nome Completo</label>
                          <input type="text" value={perfil.nome} onChange={(e) => setPerfil({...perfil, nome: e.target.value})} placeholder="Ex: Celso Jr" className="bg-[#020617] border border-slate-800 p-3 rounded-xl text-white text-xs outline-none focus:border-blue-500 w-full" />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col gap-2">
                              <label className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Nascimento</label>
                              <input type="date" value={perfil.nascimento} onChange={(e) => setPerfil({...perfil, nascimento: e.target.value})} className="bg-[#020617] border border-slate-800 p-3 rounded-xl text-white text-xs outline-none cursor-pointer w-full" />
                          </div>
                          <div className="flex flex-col gap-2">
                              <label className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Sangue</label>
                              <select value={perfil.tipoSanguineo} onChange={(e) => setPerfil({...perfil, tipoSanguineo: e.target.value})} className="bg-[#020617] border border-slate-800 p-3 rounded-xl text-white text-xs outline-none cursor-pointer w-full">
                                  <option value="">Não Sei</option>
                                  <option value="A+">A+</option><option value="A-">A-</option>
                                  <option value="B+">B+</option><option value="B-">B-</option>
                                  <option value="AB+">AB+</option><option value="AB-">AB-</option>
                                  <option value="O+">O+</option><option value="O-">O-</option>
                              </select>
                          </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col gap-2">
                              <label className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Peso (kg)</label>
                              <input type="number" step="0.1" value={perfil.peso} onChange={(e) => setPerfil({...perfil, peso: e.target.value})} placeholder="Ex: 80" className="bg-[#020617] border border-slate-800 p-3 rounded-xl text-white text-xs outline-none focus:border-blue-500 w-full" />
                          </div>
                          <div className="flex flex-col gap-2">
                              <label className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Altura (m)</label>
                              <input type="number" step="0.01" value={perfil.altura} onChange={(e) => setPerfil({...perfil, altura: e.target.value})} placeholder="Ex: 1.75" className="bg-[#020617] border border-slate-800 p-3 rounded-xl text-white text-xs outline-none focus:border-blue-500 w-full" />
                          </div>
                      </div>

                      <div className="flex flex-col gap-2">
                          <label className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Doenças Crônicas / Histórico</label>
                          <textarea value={perfil.doencasCronicas} onChange={(e) => setPerfil({...perfil, doencasCronicas: e.target.value})} placeholder="Ex: Hipertensão, Asma..." className="bg-[#020617] border border-slate-800 p-3 rounded-xl text-white text-xs outline-none focus:border-blue-500 w-full h-16 resize-none"></textarea>
                      </div>

                      <div className="flex flex-col gap-2">
                          <label className="text-[9px] uppercase font-black text-slate-400 tracking-widest">Alergias</label>
                          <textarea value={perfil.alergias} onChange={(e) => setPerfil({...perfil, alergias: e.target.value})} placeholder="Ex: Dipirona, Frutos do mar..." className="bg-[#020617] border border-slate-800 p-3 rounded-xl text-white text-xs outline-none focus:border-blue-500 w-full h-12 resize-none"></textarea>
                      </div>

                      <div className="p-4 border border-red-500/20 bg-red-500/5 rounded-2xl mt-4 space-y-4">
                          <label className="text-[9px] uppercase font-black text-red-400 tracking-widest">Contato de Emergência</label>
                          <input type="text" value={perfil.contatoEmergenciaNome} onChange={(e) => setPerfil({...perfil, contatoEmergenciaNome: e.target.value})} placeholder="Nome (Ex: Samara)" className="bg-[#020617] border border-red-500/30 p-3 rounded-xl text-white text-xs outline-none focus:border-red-500 w-full" />
                          <input type="text" value={perfil.contatoEmergenciaTel} onChange={(e) => setPerfil({...perfil, contatoEmergenciaTel: e.target.value})} placeholder="Telefone" className="bg-[#020617] border border-red-500/30 p-3 rounded-xl text-white text-xs outline-none focus:border-red-500 w-full" />
                      </div>

                      <div className="p-4 border border-blue-500/20 bg-blue-500/5 rounded-2xl mt-4">
                          <label className="text-[9px] uppercase font-black text-blue-400 tracking-widest">Segurança do App (Tela Inicial)</label>
                          <div className="flex items-center gap-4 mt-2">
                              <input type="password" value={perfil.senhaAcesso} onChange={(e) => setPerfil({...perfil, senhaAcesso: e.target.value})} placeholder="0000" className="bg-[#020617] border border-blue-500/30 p-3 rounded-xl text-white text-xs font-black tracking-widest outline-none focus:border-blue-500 w-full text-center" />
                          </div>
                      </div>

                      <button onClick={() => setModalPerfilAberto(false)} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-2xl font-black uppercase tracking-widest transition-all mt-4">
                          Salvar Ficha
                      </button>
                  </div>
              </div>
          </div>
      )}
    </main>
  );
}