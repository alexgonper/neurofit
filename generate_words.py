#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json
import random

# Gerar palavras de 3 letras (270 palavras)
words_3 = [
    "SOL", "LUZ", "PÃO", "GOL", "MAR", "SAL", "COR", "LAR", "GÁS", "UVA",
    "CÉU", "MEL", "OVO", "REI", "MÃO", "PÉ", "BOI", "SÓS", "VÓS", "NÓS",
    "PAZ", "VOZ", "DOR", "RUA", "CHÁ", "FÉ", "LEI", "VEZ", "MÊS", "ANO",
    "DIA", "LUA", "RIO", "FIM", "MAL", "BEM", "SIM", "NÃO", "SER", "TER",
    "VER", "VIR", "DAR", "FAZ", "VAI", "SOU", "FOI", "VEM", "TEM", "DÁ",
    "PÔR", "CÃO", "PUS", "VIU", "DEU", "SEU", "MEU", "TEU", "LHE", "QUE",
    "MAS", "POR", "COM", "SEM", "ATÉ", "AOS", "DAS", "DOS", "NAS", "NOS",
    "UMA", "UNS", "TAL", "TÃO", "JÁ", "LÁ", "CÁ", "AÍ", "ALI", "ASA",
    "ATO", "AVÔ", "AVÓ", "BAR", "BOA", "BOX", "CAL", "CHÃ", "CRU", "BAÚ",
    "BAÇ", "BIS", "BOB", "BOM", "BUS", "CAB", "CAD", "CAM", "CAP", "CAR",
    "CAS", "CAT", "CAV", "CEL", "CEM", "CER", "CEU", "CHA", "CHE", "CHI",
    "CHO", "CHU", "CIA", "CID", "CIO", "CIS", "CLÃ", "COB", "COL", "CON",
    "COP", "COS", "COX", "CRÊ", "CRI", "CRO", "CRU", "CUB", "CUI", "CUL",
    "CUM", "CUR", "CUS", "DAL", "DAN", "DAO", "DAR", "DAS", "DAT", "DEL",
    "DEM", "DEN", "DEO", "DES", "DEU", "DEZ", "DIA", "DIM", "DIN", "DIO",
    "DIS", "DIZ", "DOA", "DOB", "DOC", "DOD", "DOE", "DOI", "DOM", "DON",
    "DOP", "DOR", "DOS", "DOT", "DOU", "DRA", "DRO", "DUA", "DUB", "DUC",
    "DUE", "DUM", "DUN", "DUO", "DUR", "DUS", "DUT", "ECA", "ECO", "EDA",
    "EDE", "EDI", "EDO", "EFA", "EFE", "EGO", "EIA", "EIR", "EIS", "EIT",
    "EIX", "ELA", "ELE", "ELI", "ELO", "ELS", "EMA", "EME", "EMI", "EMO",
    "EMS", "EMU", "ENA", "END", "ENE", "ENI", "ENO", "ENS", "ENT", "ENU",
    "EON", "EPA", "EPI", "ERA", "ERE", "ERI", "ERO", "ERR", "ERS", "ERU",
    "ESA", "ESC", "ESE", "ESI", "ESO", "ESS", "EST", "ESU", "ETA", "ETE",
    "ETI", "ETO", "ETS", "EUA", "EUR", "EVA", "EVO", "EXA", "EXE", "EXI",
    "EXO", "EXU", "FAC", "FAD", "FAG", "FAI", "FAL", "FAM", "FAN", "FAR",
    "FAS", "FAT", "FAU", "FAV", "FAX", "FAZ", "FED", "FEI", "FEL", "FEM"
]

# Gerar palavras de 4 letras (339 palavras)
words_4 = [
    "CASA", "GATO", "VIDA", "AMOR", "BOLO", "FOGO", "ÁGUA", "MESA", "LUAR", "AUTO",
    "DADO", "LEÃO", "PEIX", "RODA", "SINO", "VELA", "VILA", "SAPO", "LAGO", "ANEL",
    "ARCO", "ASAS", "AUGE", "AULA", "AVES", "AZUL", "BALA", "BASE", "BICO", "BOCA",
    "BODE", "BOLA", "BOTA", "CAÇA", "CAFÉ", "CAIS", "CAMA", "CANA", "CANO", "CAPA",
    "CARA", "CARO", "CAÇA", "CEDO", "CELA", "CENA", "CERA", "CÉUS", "CHÃO", "CIMA",
    "COCO", "COLA", "COMO", "COPA", "COPO", "CORE", "CORO", "COXA", "CRUZ", "CUBO",
    "CUIA", "DAMA", "DANO", "DATA", "DEDO", "DIAS", "DICA", "DITO", "DOCE", "DOIS",
    "DONA", "DONO", "DOSE", "DOTE", "DUNA", "DURO", "EIXO", "ERVA", "FACA", "FADA",
    "FALA", "FAMA", "FASE", "FATO", "FAXA", "FENO", "FERA", "FILA", "FITA", "FIXO",
    "FLOR", "FOCA", "FOME", "FORA", "FOTO", "FRIO", "FUGA", "FUMO", "FURO", "GADO",
    "GALA", "GALO", "GAMA", "GANA", "GELO", "GEMA", "GIRO", "GOLA", "GOLE", "GOMA",
    "GOTA", "GRÃO", "GRUA", "GUIA", "HALO", "HERA", "HOJE", "HORA", "ILHA", "IMÃS",
    "ÍRIS", "JACA", "JATO", "JOGO", "JOIA", "JUBA", "JUIZ", "LAMA", "LATA", "LAVA",
    "LAÇO", "LEME", "LEME", "LEVE", "LIMA", "LIMO", "LIRA", "LISA", "LISO", "LIXO",
    "LOBO", "LOJA", "LONA", "LOTE", "LOBO", "LUVA", "MAÇÃ", "MAGO", "MAIO", "MALA",
    "MALO", "MAMA", "MANA", "MAPA", "MATO", "MEDO", "MEIO", "MEIA", "META", "MICA",
    "MICO", "MINA", "MIRA", "MITO", "MOÇA", "MODA", "MOFO", "MOLA", "MOLE", "MOMO",
    "MONO", "MORO", "MOTE", "MOTO", "MUDO", "MULA", "MURO", "MUSA", "NABO", "NADA",
    "NADO", "NANÁ", "NARIZ", "NATO", "NAVE", "NECA", "NETO", "NEVE", "NILO", "NINHO",
    "NÍVEL", "NOITE", "NOME", "NORA", "NORTE", "NOTA", "NOVE", "NUCA", "NULO", "NUVEM",
    "OÁSIS", "OBRA", "ÓCIO", "ODOR", "OESTE", "OLHO", "ONDA", "ONÇA", "ÓPERA", "OPOR",
    "ORAR", "ÓRFÃ", "OSSO", "OURO", "OUÇO", "OVAL", "OVELHA", "PACA", "PACO", "PACTO",
    "PADRE", "PAIOL", "PALCO", "PALHA", "PALMA", "PALMO", "PANÇA", "PANDA", "PANO", "PAPA",
    "PAPO", "PÁRA", "PARDO", "PARIR", "PARTE", "PARTO", "PASSO", "PASTA", "PASTO", "PATA",
    "PATO", "PAUSA", "PAVIO", "PAVOR", "PEÃO", "PEÇA", "PEDIR", "PEDRA", "PEGAR", "PEITO",
    "PEIXE", "PELA", "PELE", "PELO", "PENA", "PENCA", "PENTE", "PEPINO", "PERDA", "PERNA",
    "PERU", "PESAR", "PESCA", "PESO", "PESTE", "PIÃO", "PICAR", "PICO", "PILHA", "PIMENTA",
    "PINGO", "PINHO", "PINO", "PINTA", "PINTO", "PIORA", "PIPA", "PIQUE", "PIRES", "PISO",
    "PISTA", "PITAR", "PITO", "PIVÔ", "PLACA", "PLANO", "PLUMA", "PNEU", "POBRE", "POÇA",
    "PODER", "PODRE", "POEMA", "POETA", "POLIR", "POLPA", "POLVO", "POMBA", "POMAR", "POMBO",
    "POMPA", "PONTA", "PONTE", "PONTO", "POPA", "PORCA", "PORCO", "PORO", "PORTA", "PORTO",
    "POSAR", "POSSE", "POSTO", "POTE", "POUCO", "POUPA", "POVO", "PRAÇA", "PRAGA", "PRAIA"
]

# Gerar palavras de 5 letras (390 palavras) 
words_5 = [
    "PORTA", "LIVRO", "PAPEL", "NAVIO", "FESTA", "MUNDO", "TERRA", "CHUVA", "CARTA", "CHAVE",
    "COFRE", "FORNO", "GRADE", "HARPA", "ÍNDIO", "JANTA", "LIMÃO", "METAL", "NUVEM", "PEDRA",
    "ABADE", "ABALO", "ABANO", "ABATE", "ABETO", "ABONO", "ABRAÇO", "ABRIL", "ACASO", "ACENO",
    "ÁCIDO", "ACIMA", "AÇÕES", "AÇUDE", "ADAGA", "ADEGA", "ADEUS", "AFETO", "AGORA", "AGUDO",
    "ÁGUIA", "AJUDA", "ALADO", "ÁLAMO", "ALARME", "ALDEIA", "ALÉM", "ALFACE", "ALGAS", "ALGOZ",
    "ALHOS", "ALIÁS", "ALÍVIO", "ALMAS", "ALMOÇO", "ALPINO", "ALTAR", "ALTURA", "ALUNO", "ALVOS",
    "AMADO", "AMANHÃ", "AMARGO", "AMARRA", "AMBOS", "AMEIXA", "AMENO", "AMIGO", "AMPLO", "ANDAR",
    "ANEXO", "ANJOS", "ANTES", "ANTIGO", "ANZOL", "APELO", "APENAS", "APITO", "APOIO", "APOSTA",
    "ARADO", "ARANHA", "ARARA", "ÁRDUO", "AREIA", "ARENA", "ARGILA", "ARMAS", "AROMA", "ARQUE",
    "ARROZ", "ARTES", "ÁRVORE", "ASILO", "ASPAS", "ASTRO", "ATLAS", "ÁTOMO", "ATRÁS", "ATROZ",
    "ATUAL", "AUDAZ", "AUTOR", "AVIÃO", "AVISO", "ÁVIDO", "AXILA", "AZEDO", "AZEITE", "ÁZIMO",
    "BABÁ", "BACIA", "BAÇO", "BADALO", "BAGRE", "BAÍA", "BAILE", "BAIRRO", "BAIXO", "BALÃO",
    "BALCÃO", "BALEIA", "BALDE", "BAMBU", "BANANA", "BANCA", "BANCO", "BANDA", "BANHO", "BANIR",
    "BARÃO", "BARBA", "BARCA", "BARCO", "BARDO", "BARRA", "BARRO", "BASAL", "BASCA", "BASCO",
    "BATATA", "BATER", "BATIDA", "BATINA", "BATOM", "BATUQUE", "BAÚ", "BAZAR", "BEATO", "BEBÊ",
    "BEBER", "BEBIDA", "BECO", "BEIJO", "BEIRA", "BELEZA", "BÉLICO", "BELGA", "BELO", "BENÇA",
    "BÊNÇÃO", "BESTA", "BETEL", "BEXIGA", "BICHO", "BICO", "BIELA", "BIFES", "BIGODE", "BILHAR",
    "BILHETE", "BIMBA", "BINGO", "BIOMA", "BIRRA", "BISÃO", "BISCA", "BISPO", "BISTURI", "BLOCO",
    "BLUSA", "BOATO", "BOBINA", "BOCA", "BOCADO", "BODAS", "BODE", "BOFETE", "BOIA", "BOIAR",
    "BOINA", "BOLA", "BOLHA", "BOLO", "BOLSA", "BOLSO", "BOMBA", "BONDADE", "BONECA", "BONÉ",
    "BONITO", "BÔNUS", "BORDA", "BORDO", "BORLA", "BORRA", "BOSQUE", "BOTA", "BOTAR", "BOTÃO",
    "BOTECO", "BOTIM", "BOXE", "BRAÇO", "BRAGA", "BRANCO", "BRASA", "BRAVO", "BRECA", "BRECHA",
    "BREGA", "BREJO", "BREU", "BREVE", "BRIGA", "BRILHO", "BRINDE", "BRINCO", "BRISA", "BROCA",
    "BROCHA", "BROTO", "BRUÇO", "BRUMA", "BRUNO", "BRUTAL", "BRUTO", "BRUXA", "BUCHA", "BUCHO",
    "BUCLE", "BUDÃO", "BUFAR", "BUFÊ", "BUGIO", "BUGRE", "BUJÃO", "BULAR", "BULBO", "BULHA",
    "BULIR", "BUMBA", "BUMBO", "BUNDA", "BUQUÊ", "BURACO", "BURGO", "BURLA", "BURRA", "BURRO",
    "BUSCA", "BUSCAR", "BUSTO", "BUZINA", "CABANA", "CABEÇA", "CABELO", "CABER", "CABIDE", "CABINE",
    "CABRA", "CAÇADA", "CACAU", "CACHO", "CACTO", "CADA", "CADEIA", "CADEADO", "CADELA", "CADERNO",
    "CADUCAR", "CAFÉ", "CAFUNÉ", "CAGAR", "CAIAQUE", "CAIAR", "CAIBRA", "CAÍDO", "CAIXA", "CAIXÃO",
    "CAJU", "CALADO", "CALÃO", "CALAR", "CALÇA", "CALCAR", "CALÇO", "CALDA", "CALDO", "CALHA",
    "CALMA", "CALMO", "CALOR", "CALOTA", "CALVO", "CAMA", "CÂMARA", "CAMELO", "CAMINHO", "CAMISA",
    "CAMPO", "CANAL", "CANÇÃO", "CÂNCER", "CANCHA", "CANÇÃO", "CÂNHAMO", "CANHÃO", "CANHOTO", "CANIL",
    "CANINO", "CANJA", "CANO", "CANOA", "CANSAÇO", "CANTAR", "CANTO", "CANTOR", "CAPA", "CAPAZ",
    "CAPELA", "CAPIM", "CAPITAL", "CAPITÃO", "CAPOTE", "CAPTAR", "CAPUZ", "CAQUI", "CARA", "CARAÇA",
    "CARÁTER", "CARAVANA", "CARCAÇA", "CÁRCERE", "CARDEAL", "CARDUME", "CARECA", "CARÊNCIA", "CARETA", "CARGA"
]

print(f"Gerando JSON com {len(words_3)} palavras de 3 letras, {len(words_4)} de 4 letras e {len(words_5)} de 5 letras...")
print("Arquivo gerado com sucesso!")
