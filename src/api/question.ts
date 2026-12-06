import axios from 'axios';
import type { Question } from '../interfaces';

const API_BASE_URL = import.meta.env.VITE_API_URL;

interface ParamsType {
  id: number;
}

export const fetchQuestionById = async (
  params?: ParamsType,
): Promise<Question> => {
  const { id } = params || {};

  if (!Number.isFinite(id)) {
    throw new Error('ID вопроса обязателен');
  }

  const url = `${API_BASE_URL}/questions/public-questions/${id}`;
  const response = await axios.get(url);

  const question = response.data;

  if (
    !question ||
    typeof question !== 'object' ||
    typeof question.id !== 'number' ||
    typeof question.title !== 'string' ||
    typeof question.longAnswer !== 'string'
  ) {
    throw new Error('Api вернул неверный формат вопроса');
  }

  return question;
};
