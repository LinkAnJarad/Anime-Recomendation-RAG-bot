from langchain_ollama import OllamaEmbeddings
from langchain_chroma import Chroma
from langchain_core.documents import Document
import os
import pandas as pd
from tqdm import tqdm

df = pd.read_csv("dataset/mal_anime.csv")

print("Loading embedding model...")
embedding_model = OllamaEmbeddings(model="all-minilm:22m") 

db_location = "./db"

documents = []
ids = []

for i, row in df.iterrows():

    document = Document(
        page_content = f"""Title: {row['title']} \n\n Description: {row['description']} \n\n Genres: {row['Genres']} \n\n Themes: {row['Themes']} \n\n Characters: {row['characters']}""",
        metadata = {"rating": row['Rating'], "released_year": row['Released_Year']},
        id = str(i)
    )

    ids.append((str(i)))
    documents.append(document)

db = Chroma(
    collection_name="mal_anime",
    persist_directory = db_location,
    embedding_function = embedding_model
)

add_documents = not os.path.exists(db_location)

if add_documents:

    print(f"Adding {len(ids)} documents...")

    batch_size = 16
    with tqdm(total=len(documents)) as pbar:
        for i in range(0, len(documents), batch_size):
            batch_docs = documents[i : i + batch_size]
            batch_ids = ids[i : i + batch_size]
            db.add_documents(
                documents=batch_docs,
                ids=batch_ids
            )
            pbar.update(len(batch_docs))

retriever = db.as_retriever(
    search_kwargs= {"k": 5}
)
