import { Link, useNavigate, useParams } from 'react-router-dom';
import { fetchQuestionById } from '../../api/question';
import { fetchQuestionsFromAPI } from '../../api/questions';
import backBtn from '../../assets/images/backBtn.svg';
import { AnswerContainer } from '../../components/AnswerContainer/AnswerContainer';
import { FilterButton } from '../../components/FilterButton/FilterButton';
import { FiltersList } from '../../components/FiltersList/FiltersList';
import { MetaSection } from '../../components/MetaSection/MetaSection';
import { QuestionHeader } from '../../components/QuestionHeader/QuestionHeader';
import { QuestionMeta } from '../../components/QuestionMeta/QuestionMeta';
import { SideBarWrapper } from '../../components/SideBarWrapper/SideBarWrapper';
import { NavButtons } from '../../components/ui/buttons/NavButtons/NavButtons';
import { useFetch } from '../../helpers/hooks/useFetch';
import type { Skill } from '../../interfaces';
import styles from './styles.module.css';

export const QuestionDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const questionId = Number(id);

  const { data: question } = useFetch(fetchQuestionById, {
    id: questionId,
  });

  const { data } = useFetch(fetchQuestionsFromAPI);

  const questions = data?.data || [];

  const currentIndex = questions.findIndex((q) => q.id === questionId);

  const prevQuestion = currentIndex > 0 ? questions[currentIndex - 1] : null;

  const nextQuestion =
    currentIndex < questions.length - 1 ? questions[currentIndex + 1] : null;

  const toggleSkill = (skill: Skill) => {
    const params = new URLSearchParams();
    params.set('skillId', String(skill.id));
    navigate(`/?${params.toString()}`);
  };

  // Обработчики навигации
  const goToPrevQuestion = () => {
    if (prevQuestion) {
      navigate(`/questions/${prevQuestion.id}`);
    }
  };

  const goToNextQuestion = () => {
    if (nextQuestion) {
      navigate(`/questions/${nextQuestion.id}`);
    }
  };

  const skills = question?.questionSkills;
  const keyWords = question?.keywords;
  console.log(question);

  //разделяем весь текст на передложения, чтобы сделать отступы согласно макету
  const sentences = question?.longAnswer?.split(/(?<=[.!?])\s+/) ?? [];

  const authorName = question?.updatedBy?.username;

  return (
    <>
      <div className={styles.page}>
        <div className={styles.buttonContainer}>
          <img className={styles.backImg} src={backBtn} alt='' />
          <button className={styles.backButton} onClick={() => navigate('/')}>
            Назад
          </button>
        </div>
        {question && <QuestionHeader question={question} />}

        <NavButtons
          onPrev={goToPrevQuestion}
          onNext={goToNextQuestion}
          disableNext={!nextQuestion}
          disablePrev={!prevQuestion}
          className={styles.navSpread}
        />
        <AnswerContainer title='Краткий ответ'>
          {question?.shortAnswer}
        </AnswerContainer>
        <AnswerContainer title='Развёрнутый ответ'>
          <div className={styles.sentencesContainer}>
            {sentences?.map((sentence, index) => (
              <p key={index} className={styles.textContent}>
                {sentence}
              </p>
            ))}
          </div>
        </AnswerContainer>
      </div>
      <div className={styles.sideBar}>
        <SideBarWrapper>
          <MetaSection title='Уровень'>
            {question && <QuestionMeta question={question} />}
          </MetaSection>
          <MetaSection title='Навыки'>
            {
              <FiltersList>
                {skills?.map((skill) => (
                  <FilterButton
                    onClick={() => toggleSkill(skill)}
                    key={skill.id}
                  >
                    {skill.title}
                  </FilterButton>
                ))}
              </FiltersList>
            }
          </MetaSection>
          <MetaSection title='Ключевые слова'>
            {
              <ul className={styles.keyWordsList}>
                {keyWords?.map((word) => (
                  <li key={word}>
                    {' '}
                    <Link
                      to={`/?${new URLSearchParams({ keyWord: word }).toString()}`}
                    >
                      #{word}
                    </Link>
                  </li>
                ))}
              </ul>
            }
          </MetaSection>
          {authorName && (
            <div className={styles.authorSection}>
              <p className={styles.author}>
                Автор: <span className={styles.authorName}> {authorName}</span>
              </p>
            </div>
          )}
        </SideBarWrapper>
      </div>
    </>
  );
};
