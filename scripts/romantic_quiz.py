import streamlit as st
from datetime import datetime

# Configuração da página
st.set_page_config(
    page_title="Quiz do lucao",
    page_icon="❤️",
    layout="centered"
)

# CSS personalizado para cores roxo claro
st.markdown("""
<style>
    .stApp {
        background: linear-gradient(135deg, #f8f4ff 0%, #ede7ff 50%, #e6d9ff 100%);
    }
    
    .quiz-card {
        background: white;
        padding: 2rem;
        border-radius: 1rem;
        box-shadow: 0 10px 25px rgba(147, 51, 234, 0.1);
        border: 2px solid rgba(147, 51, 234, 0.2);
        margin: 1rem 0;
    }
    
    .quiz-title {
        color: #9333ea;
        text-align: center;
        font-size: 2.5rem;
        font-weight: bold;
        margin-bottom: 1rem;
    }
    
    .question-title {
        color: #9333ea;
        font-size: 1.5rem;
        font-weight: 600;
        margin-bottom: 1rem;
    }
    
    .score-display {
        font-size: 4rem;
        font-weight: bold;
        color: #9333ea;
        text-align: center;
    }
    
    .category-badge {
        background: rgba(147, 51, 234, 0.1);
        color: #9333ea;
        padding: 0.5rem 1rem;
        border-radius: 2rem;
        font-size: 0.9rem;
        display: inline-block;
        margin-bottom: 1rem;
    }
</style>
""", unsafe_allow_html=True)

# Dados das perguntas
questions = [
    {
        "id": 1,
        "question": "Qual é a data do nosso aniversário de namoro?",
        "options": ["11 de Agosto", "22 de Março", "10 de Maio", "08 de Dezembro"],
        "correct_answer": 0,  # 11 de Agosto
        "icon": "📅",
        "category": "Nosso Amor"
    },
    {
        "id": 2,
        "question": "Qual time eu torço?",
        "options": ["Flamengo", "Corinthians", "São Paulo", "Palmeiras"],
        "correct_answer": 3,  # Palmeiras
        "icon": "🏆",
        "category": "Esportes"
    },
    {
        "id": 3,
        "question": "Qual é a minha comida predileta?",
        "options": ["Pizza", "Hambúrguer", "Lasanha", "Sushi"],
        "correct_answer": 1,  # Hambúrguer
        "icon": "🍽️",
        "category": "Gastronomia"
    },
    {
        "id": 4,
        "question": "Qual é o meu exercício favorito na academia?",
        "options": ["Supino", "Agachamento", "Rosca Direta", "Levantamento Terra"],
        "correct_answer": 0,  # Supino
        "icon": "💪",
        "category": "Fitness"
    }
]

# Inicialização do estado da sessão
if 'quiz_started' not in st.session_state:
    st.session_state.quiz_started = False
if 'current_question' not in st.session_state:
    st.session_state.current_question = 0
if 'score' not in st.session_state:
    st.session_state.score = 0
if 'selected_answer' not in st.session_state:
    st.session_state.selected_answer = None
if 'show_result' not in st.session_state:
    st.session_state.show_result = False
if 'answers' not in st.session_state:
    st.session_state.answers = []

def get_score_message(score, total):
    percentage = (score / total) * 100
    if percentage == 100:
        return "Perfeito! Você me conhece muito bem, paulete! ❤️"
    elif percentage >= 75:
        return "Muito bem! Você sabe bastante sobre mim! 😍"
    elif percentage >= 50:
        return "Não foi mal! Ainda temos muito para descobrir juntos! 😊"
    else:
        return "Ops! Parece que precisamos conversar mais! 😅"

def reset_quiz():
    st.session_state.quiz_started = False
    st.session_state.current_question = 0
    st.session_state.score = 0
    st.session_state.selected_answer = None
    st.session_state.show_result = False
    st.session_state.answers = []

def start_quiz():
    st.session_state.quiz_started = True

def next_question():
    if st.session_state.selected_answer is not None:
        # Verificar se a resposta está correta
        if st.session_state.selected_answer == questions[st.session_state.current_question]['correct_answer']:
            st.session_state.score += 1
        
        # Salvar a resposta
        st.session_state.answers.append(st.session_state.selected_answer)
        
        # Próxima pergunta ou resultado
        if st.session_state.current_question + 1 < len(questions):
            st.session_state.current_question += 1
            st.session_state.selected_answer = None
        else:
            st.session_state.show_result = True

# Interface principal
if not st.session_state.quiz_started:
    # Tela inicial
    st.markdown('<div class="quiz-card">', unsafe_allow_html=True)
    st.markdown('<h1 class="quiz-title">❤️ Quiz do Amor</h1>', unsafe_allow_html=True)
    st.markdown("""
    <div style="text-align: center; margin: 2rem 0;">
        <p style="font-size: 1.2rem; color: #666;">
            Um quiz especial para testar o quanto você me conhece, meu amor! ❤️
        </p>
    </div>
    """, unsafe_allow_html=True)
    
    col1, col2, col3 = st.columns([1, 2, 1])
    with col2:
        if st.button("🚀 Começar Quiz", use_container_width=True, type="primary"):
            start_quiz()
            st.rerun()
    
    st.markdown('</div>', unsafe_allow_html=True)

elif st.session_state.show_result:
    # Tela de resultado
    st.markdown('<div class="quiz-card">', unsafe_allow_html=True)
    st.markdown('<h1 class="quiz-title">🎉 Resultado Final</h1>', unsafe_allow_html=True)
    
    st.markdown(f'<div class="score-display">{st.session_state.score}/{len(questions)}</div>', unsafe_allow_html=True)
    
    message = get_score_message(st.session_state.score, len(questions))
    st.markdown(f"""
    <div style="text-align: center; margin: 2rem 0;">
        <p style="font-size: 1.3rem; color: #666; font-weight: 500;">
            {message}
        </p>
    </div>
    """, unsafe_allow_html=True)
    
    col1, col2, col3 = st.columns([1, 2, 1])
    with col2:
        if st.button("🔄 Tentar Novamente", use_container_width=True, type="secondary"):
            reset_quiz()
            st.rerun()
    
    st.markdown('</div>', unsafe_allow_html=True)

else:
    # Tela do quiz
    question = questions[st.session_state.current_question]
    
    st.markdown('<div class="quiz-card">', unsafe_allow_html=True)
    
    # Cabeçalho da pergunta
    st.markdown(f'<div class="category-badge">{question["icon"]} {question["category"]}</div>', unsafe_allow_html=True)
    
    # Progresso
    progress = (st.session_state.current_question + 1) / len(questions)
    st.progress(progress)
    st.markdown(f"**Pergunta {st.session_state.current_question + 1} de {len(questions)}**")
    
    # Pergunta
    st.markdown(f'<h2 class="question-title">{question["question"]}</h2>', unsafe_allow_html=True)
    
    # Opções de resposta
    st.session_state.selected_answer = st.radio(
        "Escolha sua resposta:",
        range(len(question["options"])),
        format_func=lambda x: question["options"][x],
        index=st.session_state.selected_answer,
        key=f"question_{st.session_state.current_question}"
    )
    
    # Botão próxima pergunta
    st.markdown("<br>", unsafe_allow_html=True)
    button_text = "🎯 Ver Resultado" if st.session_state.current_question + 1 == len(questions) else "➡️ Próxima Pergunta"
    
    if st.button(button_text, use_container_width=True, type="primary", disabled=st.session_state.selected_answer is None):
        next_question()
        st.rerun()
    
    st.markdown('</div>', unsafe_allow_html=True)
