import { NextRequest, NextResponse } from "next/server";



export async function GET(req: NextRequest) {

    return NextResponse.json(
        {message: "ey, voici une requete GET"},
        {status: 200}
    )
    
}

export async function POST(req:NextRequest) {
    const body = await req.json()

    //effectuer une logique
    return NextResponse.json({message: "Données envoyer avec succes"})
}
export async function PUT(req:NextRequest) {
    const body = await req.json()

    //effectuer une logique
    return NextResponse.json({message: "Données mise a jour"})
}