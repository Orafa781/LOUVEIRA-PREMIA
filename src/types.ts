export interface Merchant {
  id: string;
  name: string;
  category: 'Grocery' | 'Pharmacy' | 'Restaurant' | 'Fashion' | 'Electronics' | 'Construction' | 'Fitness';
  categoryLabel: string;
  logo: string;
  imageUrl: string;
  distance: string;
  activeStatus: string;
  pointsHighlight?: string;
  isVip?: boolean;
}

export interface Receipt {
  id: string;
  merchantName: string;
  noteNumber: string;
  date: string;
  amount: number;
  status: 'Processado' | 'Pendente' | 'Recusada';
  category: string;
}

export interface LuckyNumber {
  id: string;
  ticketNumber: string;
  merchantName: string;
  nfeNumber: string;
  issueDate: string;
  status: 'CONTEMPLADO' | 'VÁLIDO' | 'PENDENTE';
  gameStatus: 'GANHADOR' | 'VÁLIDO' | 'PENDENTE';
}

export interface Winner {
  id: string;
  name: string;
  prize: string;
  store: string;
  photo: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface UserState {
  isLoggedIn: boolean;
  name: string;
  email: string;
  points: number;
  ticketsCount: number;
  scannedCount: number;
}

// Initial Mock data consistent with screenshots

export const initialMerchants: Merchant[] = [
  {
    id: 'store-1',
    name: 'Supermercado Louveira',
    category: 'Grocery',
    categoryLabel: 'Supermercado',
    logo: 'S',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLviN86sfGNW8CvgSxji8zodFq54ax5GW3NWJ4Yre9GgWxIknTHJkQ4mHgxPScHwmJ-wfX4XOix2B0qcLH72Js4l-u6hZWirqhk6thugRNshkPNk5SowbwrDT70O_WX2RmWx7-KLa7it_0A8SAWEPzEBUBbj17IioRDy08jROaqueqCegrYLPCNmIAE9-VUDaANM3A4LFL6XX1WoaEJrpAoi-b2Tf-FOHsr1fLWiYVkP4VYL78G7rHIJ5VU',
    distance: '0.5km',
    activeStatus: 'Ativa'
  },
  {
    id: 'store-2',
    name: 'Farmácia Central',
    category: 'Pharmacy',
    categoryLabel: 'Farmácia',
    logo: 'F',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLsIxkB8kYVbvlWsJdz0HBRFsUKIWCc4OJcH6rVqzwVRU2DbA4Oihlhw_s4ZDMAUof48XHn5r2NXMZxnAvXD5T8JApI-q9tY267lybLB43lLb7RReZNIKMFnzX7HhxsSGcY7VM5BR9_O0XJV21zYQavXLKVwQ-SgY_J4fhV-N8Al5UuLEl0uBtidy_-jQcx4_SIfq-OOrxQzg1gk8q6sHgSt-UOiHxhQNauA0JEKC-idVHbRPtOHj8kgmpo5',
    distance: '1.5km',
    activeStatus: 'Ativa'
  },
  {
    id: 'store-3',
    name: 'Boutique Elegance',
    category: 'Fashion',
    categoryLabel: 'Moda',
    logo: 'B',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLsM_hQrSz0gmE96aIJ8RUWTFh4J2dmxYpHHRS-J_G6UfAKp8NZ3WXEbUrlqfAGvSl8MEpqKUORC0t3c068VrbDEoscQdHUdnvGmTXBpop89e8lsGTss4BrkEHZoz37ny8CCZ0cJlYYf9ImYGTJzaMf8Q-QT3yMOZNdpBUhqm9wFIzS2yRpnkTYi6AzGkak6rMjdhTua8UFJzRohJPq_bGtsZWYPvvy-L_cKGBsUaeJji7fCl-Cwdumg_LA',
    distance: '2.1km',
    activeStatus: 'Ativa'
  },
  {
    id: 'store-4',
    name: 'Restaurante Sabor',
    category: 'Restaurant',
    categoryLabel: 'Restaurante',
    logo: 'R',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLtMFn5XhvAiD42WGPfySZl6T9po3yTqgUb-2EUbWm1gQqDIuMJGQjrMRD_xPYNJ5Zr5nV4c4iclU4sfNOEfVZWmVKpHDhpg421Zzbng4r0yhLfxKHkVJt5Fp6-YvRCwEQaiPYgQovmqnof6lwmOanbPr8mDIEtIGtAj36HUhMWe2y4OJaSMhDvJzjwEFE_Scx_1NEZmtv1j9O9CnIsU8GiQdNBPzEczP39Hcf4J4ep2_QgLThOLGPT2MnKK',
    distance: '2.8km',
    activeStatus: 'Ativa'
  },
  {
    id: 'store-5',
    name: 'Academia Fit',
    category: 'Fitness',
    categoryLabel: 'Academia',
    logo: 'A',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLvdcpaPuD7BJZA0jTrsqwuaRAu2UUHvunUoodMNMjjFknLQtfd2hiYAaGciZQm06ONOWyiY84KsZ56--NsS1D9W7nnarjVE6_-hZarQZJ9EYmRw49xTD2JDxLlkcH2ExmPs2A5DJp84fy87BhS4OrfLnlpOsgx_Z6-CaNdzpxk1jbnTw5vflZs4z4UVTsGIxqtilz8VHpYIJWyepakKxvIwPy2D8lOzB2lkhOp97OG0_82fAizaFrSUcolY',
    distance: '3.5km',
    activeStatus: 'Ativa'
  },
  {
    id: 'store-6',
    name: 'Louveira Tintas',
    category: 'Construction',
    categoryLabel: 'Construção',
    logo: 'LT',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLvjiATS6VllTeKxyG-jAcdqJuHfJvgNFFZdhSe-d392KahqEk-SGUDvJvikqqJFcjIzLxC06PlOgovAPhuChkgWadsJBz2XJPXn1S2c0gouoe-HbYFNW9cMEyMKeJms7CL3MW09lV6pzWGm_d1fZ5-A-BY-pMtgExyyT-M3ftxDtALTWPtXIlV7ej-c95xImEidxFoosYdC1OkkJJM7fOe-IDKGmRU56uUWvt81f9NI5kChQmr9aaxBz8mR',
    distance: '4.2km',
    activeStatus: 'Ativa'
  },
  {
    id: 'store-7',
    name: 'Sacolão Louveira',
    category: 'Grocery',
    categoryLabel: 'Supermercado',
    logo: 'S',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLu1AGl_aSFOI8gw5Zysi5l3pQ7aX-gRsOJzcYByoxeOafRnA4dVwi_T7cAhu75MQvszKBg95y0qwYUj0j-Mt2dQL5kbyZSlOVjMXxeTNZC3vHLOHibQOCpyHDY5sW_kc_ntmCjEcQlQ0A-IbOLz4UChLp0aW8fTWGk3c3dYB-zU4vrgnhM_wAKY-OLVTiHdMfNOajuGMGLWbKYt70v3e7m7EExzS_dK0L2gVeL3B9xKyMpfBp4_NXNgakM',
    distance: '1.1km',
    activeStatus: 'Ativa',
    pointsHighlight: 'Ganhe 2x pontos'
  },
  {
    id: 'store-8',
    name: 'Farmácia Vida',
    category: 'Pharmacy',
    categoryLabel: 'Farmácia',
    logo: 'F',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLv_2fSDVSjT9v1ImJDdPghd2DIoOyWX5QBulEmLoYJeLef4cb-m6rKTNQUdPzJzv1dShpzjieYT-pV7IjbbsOWBYnstL4zJqmYvaxpQDhdVVIzoM6M8MEDQ-JZS_dOoPxTROXN2Rmx-o0e39wgDIhgbQUslH8oCiB3GSbdp1U-8AHyWyleollJIH5rZxYBpd4zULzzw8Chmyd5IzSNSjLrKLplC2IRwR34TdC8sr618sP0Lx_qRibxUaYTt',
    distance: '3.0km',
    activeStatus: 'Ativa'
  },
  {
    id: 'store-9',
    name: 'Empório Louveira Central',
    category: 'Grocery',
    categoryLabel: 'Supermercado',
    logo: 'E',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLu1AGl_aSFOI8gw5Zysi5l3pQ7aX-gRsOJzcYByoxeOafRnA4dVwi_T7cAhu75MQvszKBg95y0qwYUj0j-Mt2dQL5kbyZSlOVjMXxeTNZC3vHLOHibQOCpyHDY5sW_kc_ntmCjEcQlQ0A-IbOLz4UChLp0aW8fTWGk3c3dYB-zU4vrgnhM_wAKY-OLVTiHdMfNOajuGMGLWbKYt70v3e7m7EExzS_dK0L2gVeL3B9xKyMpfBp4_NXNgakM',
    distance: '0.8km',
    activeStatus: 'Ativa',
    pointsHighlight: 'Win 2x points',
    isVip: true
  },
  {
    id: 'store-10',
    name: 'Drogaria Saúde Total',
    category: 'Pharmacy',
    categoryLabel: 'Farmácia',
    logo: 'D',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLv_2fSDVSjT9v1ImJDdPghd2DIoOyWX5QBulEmLoYJeLef4cb-m6rKTNQUdPzJzv1dShpzjieYT-pV7IjbbsOWBYnstL4zJqmYvaxpQDhdVVIzoM6M8MEDQ-JZS_dOoPxTROXN2Rmx-o0e39wgDIhgbQUslH8oCiB3GSbdp1U-8AHyWyleollJIH5rZxYBpd4zULzzw8Chmyd5IzSNSjLrKLplC2IRwR34TdC8sr618sP0Lx_qRibxUaYTt',
    distance: '1.2km',
    activeStatus: 'Ativa'
  },
  {
    id: 'store-11',
    name: 'Bella Italia Louveira',
    category: 'Restaurant',
    categoryLabel: 'Restaurante',
    logo: 'BI',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLtIvEALCsrN1FN1SgLpZ6V-o3HDiXMqcfcKSUD8hzfQ1Nyo4OFcrCdSNb-zQnFQuFpqDFj2nEkGv_3slv45MJqDDkxm3ORKSGW2pBwefFVrTKSZjtzHeMLFd8czEKCZrXXeDptLqvoWDinRxifTwtJBQhNVWh4Rw4wb9PoGhBw8g1L31LLiLcllkGUbSJujSoTuF7VsLLqIe2MsJT-2FbOXakXg6S6ll9pMPTFgI59-aGWMU-c1UDRLvD5H',
    distance: '2.5km',
    activeStatus: 'Ativa',
    pointsHighlight: 'Win 2x points',
    isVip: true
  },
  {
    id: 'store-12',
    name: 'Moda Urbana',
    category: 'Fashion',
    categoryLabel: 'Moda',
    logo: 'MU',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLvp3ZX9oS770Ivy9LIna0wX8JgZ7CJNOmTYJbQhMt4Z927eHtpDAo9FFRFg5FALZodhncU-9xk9iweBHyH1LSwoa-8lQYpiqzwtxFh7LV79SfoQwaWw4TnimtdIqL1zR2TCrbGpzBiO_1qKJH8gKNvtefkbPFIu1GBW4ePngUK3mdAy04lc-i8d4YDiGykHEfLSMoxajxgOKgytVHeaz4crFZr7EF-a67WzLe9U7v_KmuHrbgLUe4T10-GL',
    distance: '3.1km',
    activeStatus: 'Ativa'
  },
  {
    id: 'store-13',
    name: 'Tech Louveira',
    category: 'Electronics',
    categoryLabel: 'Eletrônicos',
    logo: 'TL',
    imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLvew3EYfWsjYZIMhYh-N7c7GNjafVd8cvE_8BSPTxNNhTnH6I4HXm5-L20fGBEpst21OQVHNaMFOF74uMBeeRUT2q7eWM7x-axlhh_INCBkKdmqH-rgOZLSG6wjwIKECJFZCPuQb8bxDlwr2CGLMtwvBzcs79Kro3XNKDIBQpa_hdgmEgZFnevSXXoPouU2xEPpPrENhI4Shsbd7b5yX1XlEcSiyq9UCipSHZ-oGKyrqhY5sIjU1J-CK_3E',
    distance: '4.0km',
    activeStatus: 'Ativa'
  }
];

export const initialReceipts: Receipt[] = [
  {
    id: 'rec-1',
    merchantName: 'Supermercado Louveira',
    noteNumber: 'Nota #4521',
    date: 'Hoje, 14:20',
    amount: 156.40,
    status: 'Processado',
    category: 'Grocery'
  },
  {
    id: 'rec-2',
    merchantName: 'Drogaria Central',
    noteNumber: 'Nota #8892',
    date: 'Ontem, 09:15',
    amount: 42.90,
    status: 'Processado',
    category: 'Pharmacy'
  },
  {
    id: 'rec-3',
    merchantName: 'Padaria do Bairro',
    noteNumber: 'Nota #1102',
    date: '15 Out, 18:30',
    amount: 22.00,
    status: 'Pendente',
    category: 'Restaurant'
  },
  {
    id: 'rec-4',
    merchantName: 'Supermercado Silva',
    noteNumber: 'Nota #2844',
    date: 'Hoje, 10:45',
    amount: 112.50,
    status: 'Processado',
    category: 'Grocery'
  }
];

export const initialLuckyNumbers: LuckyNumber[] = [
  {
    id: 'lucky-1',
    ticketNumber: '124.982',
    merchantName: 'Supermercado Alvorada',
    nfeNumber: '002.491.022',
    issueDate: '12 Out 2023',
    status: 'CONTEMPLADO',
    gameStatus: 'GANHADOR'
  },
  {
    id: 'lucky-2',
    ticketNumber: '451.002',
    merchantName: 'Drogaria Louveira Sul',
    nfeNumber: '102.394.882',
    issueDate: '08 Nov 2023',
    status: 'VÁLIDO',
    gameStatus: 'VÁLIDO'
  },
  {
    id: 'lucky-3',
    ticketNumber: '882.119',
    merchantName: 'Churrascaria do Gaúcho',
    nfeNumber: 'Processando QR Code',
    issueDate: 'Ontem, 14:20',
    status: 'PENDENTE',
    gameStatus: 'PENDENTE'
  },
  {
    id: 'lucky-4',
    ticketNumber: '210.334',
    merchantName: 'Loja de Roupas Estilo',
    nfeNumber: '009.112.445',
    issueDate: '02 Nov 2023',
    status: 'VÁLIDO',
    gameStatus: 'VÁLIDO'
  }
];

export const initialWinners: Winner[] = [
  {
    id: 'win-1',
    name: 'Mariana S.',
    prize: 'R$ 500,00 Voucher',
    store: 'Loja de Roupas Chic',
    photo: 'https://lh3.googleusercontent.com/aida/AP1WRLtzI3P07vIt5BwNZ7Uv2QITPN5qoZt9mwa_zSSR4F41W1aKoOWIJRiBOk6Wv5uQlEL-RtQ5fXumJEhJvRqTFBmSB6CyGE-46pBv2xVriPQ3bQx9YnUXwg9t9j1o41g9I4mSvGFH-rDYDviEFFlIE2OSN0Lq_lfk_DDVAs1BcyGz8L2JmO3yoq57B1NLVq8zdD1t7JSLD4MNiVYbpHlzEcY-zTMTeiOfzihlRJ4AkXUxIgqm2dk1H8r3rMnz'
  },
  {
    id: 'win-2',
    name: 'João Paulo T.',
    prize: 'R$ 500,00 Voucher',
    store: 'Padaria Central',
    photo: 'https://lh3.googleusercontent.com/aida/AP1WRLuoZBcrB1L1BwwEP6IbiqV0RI17ytsl2wcV4oICAp02Q7199HCAfkKl_o2cw_AbWqF_JwAL-kPyVVqOM6e93mXivXkJHP8Ndv2uuriP1sKFAng1ohiJT8zfvTUgwPijurap1AC-havH6gTZCGVlPjKOM6WezH7U5-WQF-m84iv4d4admR_6EsJLQmyCHJwQm44Fu3ER_fGa42F4vAaa8GFIkP0Tw5twBFE1ewALX4S1xquKAZSiAuSw0iHD'
  },
  {
    id: 'win-3',
    name: 'Cláudia R.',
    prize: 'R$ 500,00 Voucher',
    store: 'Farmácia Louveira',
    photo: 'https://lh3.googleusercontent.com/aida/AP1WRLs1dr_ABtQ6xengnn3vFG9WtdlbnAh3UPTaXJOUiI7vz9Yu-pNgNEE7xS6cThjp3LuPmDI8ueqz9i3o0fuxHPmes1YpHbTMeN9xnZJcaoYN7GCSXPt0bwrpxCdH3M81zsKNpJQ107WJ64EbLnBIJ8hYtxXlUfiGWkG1NtkFtMLmbABieTjZbKm3cbi7pZeOB4uawykmT67cA2BdVimWkutTHDHOYjFUp8DfA9QwsFqVz4nc7TleSCs3zs0'
  }
];

export const initialFaqs: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Como faço para participar do Louveira Premiada?',
    answer: 'Para participar, basta realizar compras nos estabelecimentos parceiros de Louveira, solicitar seu cupom fiscal com CPF, e escanear o QR Code aqui no aplicativo ou digitar os dados manualmente. Cada valor acumulado gera Números da Sorte automaticamente.'
  },
  {
    id: 'faq-2',
    question: 'Onde vejo meus Números da Sorte?',
    answer: 'Você pode visualizar todos os seus números ativos na aba/seção "Prêmios". Lá você encontrará a lista detalhada por sorteio, cupons processados e o status de cada um como VÁLIDO, PENDENTE ou CONTEMPLADO.'
  },
  {
    id: 'faq-3',
    question: 'O que fazer se o QR Code não funcionar?',
    answer: 'Caso o QR Code esteja ilegível ou sob uma iluminação desfavorável, você pode registrar utilizando a "Entrada Manual" inserindo o CNPJ, data da compra e o valor da nota. Nossa equipe validará em até 24 horas.'
  },
  {
    id: 'faq-4',
    question: 'Como os ganhadores são notificados?',
    answer: 'Os ganhadores recebem uma notificação direta no aplicativo, um e-mail oficial no endereço cadastrado em seu perfil, e a equipe organizadora da Prefeitura de Louveira realiza contato direto para agendar a entrega oficial.'
  }
];
