import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default async function Register() {
    return (
        <form className="flex flex-col items-center mb-20 mt-10">
        <Card className="max-w mx-auto mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Realize seu cadastro</CardTitle>
          </CardHeader>
          <CardContent>
            <div className=" flex flex-col w-2xl p-2">
                <span className="mb-1">Email</span>
                <input type="text" placeholder="Insira seu email" className="border p-2 mb-4" />
                <span className="mb-1">Nome</span>
                <input type="text" placeholder="Insira seu nome" className="border p-2 mb-4"  />
                <span className="mb-1">Senha</span>
                <input type="text" placeholder="Insira sua senha" className="border p-2 mb-4" />
                <Button className="mt-4 mb-4 bg-black text-white cursor-pointer">Cadastre-se</Button>
            </div>
          </CardContent>
        </Card>
        </form>
    )
}
