import os
import requests
from PIL import Image
from io import BytesIO
import time

# Base URL for Steve P images -> RWSa-T-00.png to RWSa-T-21.png
base_url = "https://steve-p.org/cards/pix/RWSa-T-{:02d}.png"

public_dir = r"C:\Users\ghlva\.gemini\antigravity\scratch\arcano-pessoal\public\cards"
os.makedirs(public_dir, exist_ok=True)

for i in range(22):
    url = base_url.format(i)
    try:
        print(f"Buscando {url}...")
        response = requests.get(url, headers={"User-Agent": "Mozilla/5.0"})
        if response.status_code == 200:
            # Abrir imagem e converter para WebP
            img = Image.open(BytesIO(response.content))
            # Garantir RGB caso possua paleta ou alpha com problemas, 
            # as pngs do RWS geralmente tem alpha, vamos mantê-lo ou remover com bg branco
            if img.mode in ('RGBA', 'LA'):
                background = Image.new('RGB', img.size, (255, 255, 255))
                background.paste(img, mask=img.split()[3]) # 3 is alpha channel
                img = background
            elif img.mode != 'RGB':
                img = img.convert('RGB')
                
            webp_path = os.path.join(public_dir, f"{i}.webp")
            img.save(webp_path, "WEBP", quality=85)
            print(f"Salvo -> {i}.webp")
        else:
            print(f"Erro HTTP {response.status_code} ao buscar {url}")
        time.sleep(1)
    except Exception as e:
        print(f"Erro ao processar {i}: {e}")

print("Conversao WebP concluida.")
