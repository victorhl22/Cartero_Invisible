from pydantic import BaseModel, Field, field_validator


#Modelo Pydantic
class Carta(BaseModel):

    remitent: str = Field(min_length=1)
    destinatari: str = Field(min_length=1)
    contingut: str = Field(min_length=1)
    personatge: str = Field(default="")
    usuari_id: str | None = None

    @field_validator("remitent", "destinatari", "contingut")
    @classmethod
    def text_obligatori_no_buit(cls, valor: str) -> str:
        valor = valor.strip()
        if not valor:
            raise ValueError("Aquest camp no pot estar buit")
        return valor