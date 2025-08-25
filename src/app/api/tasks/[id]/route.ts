import { NextRequest, NextResponse } from "next/server";
import tasks from "@/data/tasks.json"

type Props = {
    params: Promise<{id: number}>;
}

export async function GET(req: NextRequest, { params }:Props ) {
    const id = {await params}.id;

    const task = tasks.find((t) => t.id == id);
    console.log(task);

    if (!task) {
        return NextResponse.json(
            {message: "Tache non trouve"},
            {status: 404}
        );
    }

    return NextResponse.json(task, {status: 200});
}