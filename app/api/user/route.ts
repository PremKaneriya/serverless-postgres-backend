import { NextRequest, NextResponse } from "next/server";
import { AddUser, User } from "./user.types";
import { addUser, fetchUserById, findByEmail, findById } from "./user.model";

export const POST = async (req: NextRequest): Promise<NextResponse> => {
  try {
    const reqbody: AddUser = await req.json();

    const { email } = reqbody;

    const findEmail: User | undefined = await findByEmail(email);
    if (findEmail) {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 400 }
      );
    }

    const requestBodyKeys: string[] = Object.keys(reqbody);
    const requestBodyValues: any[] = Object.values(reqbody);

    const randomId =
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15);
    const nowDate = new Date();
    const columns: string[] = [
      ...requestBodyKeys,
      "created_at",
      "updated_at",
      "id",
    ];
    const values: string[] = [...requestBodyValues, nowDate, nowDate, randomId];
    const placeholders: string = Array.from(
      { length: columns.length },
      (_, i) => `$${i + 1}`
    ).join(", ");

    await addUser(columns, values, placeholders);

    return NextResponse.json(
      { data: "User added successfullty" },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: `Something went wrong ${error.message}` },
      { status: 500 }
    );
  }
};

export const GET = async (req: NextRequest): Promise<NextResponse> => {
  try {
    const id = req.nextUrl.searchParams.get("id");

    const user: User | undefined = await fetchUserById(id as string);

    return NextResponse.json(
      { data: user }, 
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};
