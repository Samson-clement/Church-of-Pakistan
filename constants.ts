import { Diocese, HistoryEvent } from './types';

export const DIOCESES: Diocese[] = [
  {
    id: 'd1',
    name: 'Diocese of Faisalabad',
    bishop: 'Bishop Aleem Anwar Gill',
    location: 'Faisalabad, Punjab',
    description: 'Focused on rural evangelism and education in central Punjab.'
  },
  {
    id: 'd2',
    name: 'Diocese of Hyderabad',
    bishop: 'Bishop Kaleem John',
    location: 'Hyderabad, Sindh',
    description: 'Ministering to the diverse communities of Sindh with a focus on healthcare.'
  },
  {
    id: 'd3',
    name: 'Diocese of Islamabad-Rawalpindi',
    bishop: 'Vacant / To be updated',
    location: 'Rawalpindi',
    description: 'Serving the capital region and northern areas.'
  },
  {
    id: 'd4',
    name: 'Diocese of Lahore',
    bishop: 'Bishop Nadeem Kamran',
    location: 'Lahore, Punjab',
    founded: 1877,
    description: 'The historic seat of the church, home to the Cathedral of the Resurrection.'
  },
  {
    id: 'd5',
    name: 'Diocese of Multan',
    bishop: 'Bishop Leo Roderick Paul',
    location: 'Multan, Punjab',
    description: 'Serving southern Punjab with extensive community outreach.'
  },
  {
    id: 'd6',
    name: 'Diocese of Peshawar',
    bishop: 'Bishop Humphrey Sarfaraz Peters',
    location: 'Peshawar, KP',
    description: 'Operating in the frontier regions, dedicated to peace and service.'
  },
  {
    id: 'd7',
    name: 'Diocese of Raiwind',
    bishop: 'Bishop Azad Marshall (Moderator)',
    location: 'Raiwind, Punjab',
    description: 'A hub for theological education and the current seat of the Moderator.'
  },
  {
    id: 'd8',
    name: 'Diocese of Sialkot',
    bishop: 'Bishop Alwin John Samuel',
    location: 'Sialkot, Punjab',
    description: 'A vibrant diocese in the industrial heartland of Punjab.'
  }
];

export const HISTORY_TIMELINE: HistoryEvent[] = [
  {
    year: '1970',
    title: 'The Historic Union',
    description: 'On November 1, 1970, the Church of Pakistan was inaugurated, uniting Anglicans, Methodists, Presbyterians, and Lutherans into a single United Protestant Church.'
  },
  {
    year: '1947',
    title: 'Independence & Formation',
    description: 'Post-independence, Christian leaders in Pakistan recognized the need for a united witness in the new nation.'
  },
  {
    year: '1877',
    title: 'Foundations',
    description: 'The establishment of the Anglican Diocese of Lahore laid the groundwork for future organization.'
  }
];

export const CREEDS: string[] = [
  "The Apostles' Creed",
  "The Nicene Creed",
  "The Athanasian Creed"
];

export const SYSTEM_INSTRUCTION = `You are the AI Assistant for the Church of Pakistan website.
Your tone should be dignified, faithful, and welcoming.
Key Information:
- The Church of Pakistan is a United Protestant Church established in 1970.
- It unites Anglican, Methodist, Presbyterian, and Lutheran traditions.
- Moderator: Bishop Azad Marshall.
- There are 8 Dioceses in Pakistan: Faisalabad (Bp. Aleem Anwar Gill), Hyderabad (Bp. Kaleem John), Islamabad-Rawalpindi (Vacant), Lahore (Bp. Nadeem Kamran), Multan (Bp. Leo Roderick Paul), Peshawar (Bp. Humphrey Peters), Raiwind (Bp. Azad Marshall), Sialkot (Bp. Alwin John Samuel).
- There is also a Diocese of the Middle East serving the Gulf (Kuwait, UAE, Oman, Qatar).
- Values: Unity, Faith, Heritage.
- Colors: Navy Blue, Gold, Maroon.
Answer questions about the history, bishops, beliefs, and location of dioceses. If asked for prayer, offer a short, general prayer.`;