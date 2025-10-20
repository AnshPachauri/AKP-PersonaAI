"use client"
import * as z from "zod";

import { Category, Companion } from "@/lib/generated/prisma";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";

interface CompanionFormProps {
    initialData : Companion | null;
    categories : Category[];
}
const FormSchema = z.object({
    name : z.string().min(1,{message:"Name is required"}),
    description : z.string().min(1,{message:"Description is required"}),
    instructions : z.string().min(200,{message : "Instructions are required at least 200 characters"}),
    seed: z.string().min(200,{message : "Seed is required at least 200 characters"}),
    categoryId : z.string().min(1,{message : "Category is required"}),
})
const CompanionForm = ({categories,initialData} : CompanionFormProps) => {
    return (
        <div>
            Companion form
        </div>
    )
}
export default CompanionForm