export const generateClinicalAnalysis = (name, mood, logs, hits, misses) => {
    const total = hits + misses;
    const efficiency = total > 0 ? (hits / total) : 0;
    let insights = [];

    // 1. Impulsivity
    const fastErrors = logs.filter(l => l.result === 'miss' && l.time < 2.0).length;
    const slowErrors = logs.filter(l => l.result === 'miss' && l.time > 5.0).length;

    if (fastErrors > 2) insights.push({ type: 'warning', title: 'Índice de Impulsividade Alto', text: 'Notei vários erros rápidos (< 2s). Ansiedade de resposta detectada. Respire e processe antes de clicar.' });
    else if (slowErrors > 2) insights.push({ type: 'info', title: 'Fadiga de Processamento', text: 'Erros após longa hesitação indicam esforço cognitivo real e persistência, não falta de atenção.' });

    // 2. Stamina
    if (logs.length >= 10) {
        const third = Math.floor(logs.length / 3);
        const firstRate = logs.slice(0, third).filter(l => l.result === 'hit').length / third;
        const lastRate = logs.slice(-third).filter(l => l.result === 'hit').length / third;

        if (firstRate - lastRate > 0.3) insights.push({ type: 'warning', title: 'Queda de Stamina Mental', text: 'Começou bem mas caiu no final. Sinal clássico de fadiga metabólica. Considere pausas ativas.' });
        else if (lastRate > firstRate) insights.push({ type: 'success', title: 'Aquecimento Cognitivo', text: 'Terminou melhor que começou! Seu cérebro "pegou no tranco" executivo. Ótima neuroplasticidade.' });
    }

    // 3. Frustration
    let maxCons = 0, currBy = 0;
    logs.forEach(l => { if (l.result === 'miss') currBy++; else { maxCons = Math.max(maxCons, currBy); currBy = 0; } });
    if (Math.max(maxCons, currBy) >= 3) insights.push({ type: 'warning', title: 'Cascata de Frustração', text: 'Erros em sequência detectados. Baixa tolerância momentânea à falha. Ao errar, pare 5s.' });

    // Mood Cross-ref
    if (mood === 'tired' && efficiency > 0.8) insights.push({ type: 'success', title: 'Reserva Cognitiva Robusta', text: 'Relatou cansaço mas manteve alta precisão. Seu cérebro opera bem mesmo sob estresse.' });
    else if (mood === 'good' && efficiency < 0.6) insights.push({ type: 'warning', title: 'Excesso de Confiança?', text: 'Sentindo-se bem, mas com baixa precisão. Atenção aos detalhes.' });

    if (insights.length === 0) insights.push({ type: 'info', title: 'Estabilidade Comportamental', text: 'Sessão estável. Sem picos de impulsividade ou quedas de atenção. Linha de base saudável.' });

    return insights[0];
};
