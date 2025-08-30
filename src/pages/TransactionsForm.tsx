/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useId, useState, type ChangeEvent, type FormEvent } from "react"
import { TransactionType, type CreateTransactionDTO } from "../types/transactions"
import { getCategories } from "../services/categoryService"
import type { Category } from "../types/category"
import Card from "../components/Card"
import TransactionTypeSelector from "../components/TransactionTypeSelector"
import Input from "../components/Input"
import { AlertCircle, Calendar, DollarSign, Save, Tag } from "lucide-react"
import Select from "../components/Select"
import Button from "../components/Button"
import { useNavigate } from "react-router"
import { toast } from "react-toastify"
import { createTransaction } from "../services/transactionService"
import { formatCurrency } from "../utils/formatter"

interface formData {
    description: string
    amount: number
    date: string
    categoryId: string
    type: TransactionType
}

const initialFormData = {
    description: "",
    amount: 0,
    date: "",
    categoryId: "",
    type: TransactionType.EXPENSE
}

const TransactionsForm = () => {
    const [categories, setCategories] = useState<Category[]>([])
    const [formData, setFormData] = useState<formData>(initialFormData)
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState<boolean>(false)
    const formId = useId()
    const navigate = useNavigate()

    useEffect(() => {
        const fetchCategories = async (): Promise<void> => {
            const response = await getCategories()
            setCategories(response)
        }

        fetchCategories()
    }, [])

    const filteredCategories = categories.filter((category) => category.type === formData.type)

    const handleTransactionType = (itemType: TransactionType): void => {
        setFormData((prev) => ({ ...prev, type: itemType }))
    }

    const handleChange = (event: ChangeEvent<HTMLSelectElement | HTMLInputElement>): void => {
        const { name, value } = event.target

        if (name === "amount") {
            const onlyNumbers = value.replace(/\D/g, "");

            const numericValue = parseFloat(onlyNumbers) / 100;

            setFormData((prev) => ({
                ...prev,
                amount: isNaN(numericValue) ? 0 : numericValue,
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }

    }

    const handleCancel = () => {
        navigate("/transacoes")
    }

    const validateForm = (): boolean => {
        if (!formData.description || !formData.amount || !formData.categoryId || !formData.date || !formData.type) {
            setError("Preencha todos os Campos!")
            return false
        }

        if (formData.amount <= 0) {
            setError("O valor deve ser maior que zero!")
            return false
        }

        return true
    }

    const handleSubmit = async (event: FormEvent): Promise<void> => {
        event.preventDefault()
        setLoading(true)
        setError(null)

        try {
            if (!validateForm()) {
                return
            }

            const transactionData: CreateTransactionDTO = {
                description: formData.description,
                amount: formData.amount,
                categoryId: formData.categoryId,
                type: formData.type,
                date: `${formData.date}T12:00:00.000Z`

            }

            await createTransaction(transactionData)
            toast.success("Transação adicionada com sucesso!")
            navigate("/transacoes")
        } catch (error) {
            toast.error("Falha ao adicionar transação!")
        } finally {
            setLoading(false)
        }

    }

    return (
        <div className="container-app py-8">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold mb-6">Nova Transação</h1>
                <Card>

                    {error && (
                        <div className="flex items-center bg-red-300 border border-red-700 rounded-xl p-4 mb-6 gap-2">
                            <AlertCircle className="w-5 h-5 text-red-700" />
                            <p className="text-red-700">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-4 flex flex-col gap-2">
                            <label htmlFor={formId}>Tipo de Transação</label>
                            <TransactionTypeSelector
                                id={formId}
                                value={formData.type}
                                onChange={handleTransactionType}
                            />
                        </div>
                        <Input
                            label="Descrição"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Ex: Supermercado, Salário, etc..."
                            className={`${error && !formData.description ? 'border-red-700' : ''}`}
                        />
                        <Input
                            label="Valor"
                            name="amount"
                            step="0.01"
                            type="text"
                            value={formData.amount ? formatCurrency(formData.amount) : ""}
                            onChange={handleChange}
                            placeholder="R$ 0,00"
                            icon={<DollarSign className="w-4 h-4"
                            />}
                            className={`${error && formData.amount <= 0 ? 'border-red-700' : ''}`}
                        />
                        <Input
                            label="Data"
                            name="date"
                            type="date"
                            value={formData.date}
                            onChange={handleChange}
                            placeholder="R$ 0,00"
                            icon={<Calendar className="w-4 h-4" />}
                            className={`${error && !formData.date ? 'border-red-700' : ''}`}
                        />
                        <Select
                            label="Categoria"
                            name="categoryId"
                            value={formData.categoryId}
                            onChange={handleChange}
                            icon={<Tag className="w-4 h-4" />}
                            className={`${error && !formData.categoryId ? 'border-red-700' : ''}`}
                            options={[
                                { value: "", label: "Selecione uma categoria" },
                                ...filteredCategories.map((category) => ({
                                    value: category.id,
                                    label: category.name
                                }))
                            ]}
                        />

                        <div className="flex justify-end space-x-3 mt-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleCancel}
                                disabled={loading}
                            >
                                Cancelar
                            </Button>
                            <Button
                                type="submit"
                                variant={formData.type === TransactionType.EXPENSE ? 'danger' : 'success'}
                                disabled={loading}
                            >
                                {loading ? (
                                    <div className="flex items-center justify-center ">
                                        <div className="w-5 h-5 border-4 border-red-950 border-t-transparent rounded-full animate-spin mr-2" />
                                    </div>
                                ) : <Save className="w-4 h-4 mr-2" />
                                }
                                Salvar
                            </Button>
                        </div>

                    </form>
                </Card>
            </div>
        </div>
    );
}

export default TransactionsForm;