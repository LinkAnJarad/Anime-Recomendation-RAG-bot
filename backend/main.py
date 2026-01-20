from langchain_ollama.llms import OllamaLLM
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from vector import retriever
from langchain_core.messages import HumanMessage, AIMessage
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

model = OllamaLLM(model="qwen3:0.6b")

template = """
Provided are some relevant shows to the user query obtained from a dataset (note that the list may result as empty): {shows}

Here is the user query: {query}

/no_think
"""

chat_history = []

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful AI assistant for recommending anime."),
    MessagesPlaceholder(variable_name="chat_history"),
    ("human", template)
])

chain = prompt | model

###########################

class Message(BaseModel):
    text: str
    retrieve: bool

@app.post("/api/send_message")
async def send_message(message: Message):

    shows = []
    if message.retrieve:
        print("Retrieving...")
        shows = retriever.invoke(message.text)
    else:
        shows = []

    print("Invoking chain...")

    response = chain.invoke({
        "shows": shows,
        "query": message.text,
        "chat_history": chat_history
    })

    chat_history.append(HumanMessage(content=message.text))
    chat_history.append(AIMessage(content=response))

    return {
        "ai_response": response,
        "chat_history": [i.content for i in chat_history]
    }
