"use client";

import "./viewBudget.scss";
import { useBudgetStore } from "@/store/budgetStore";
import { AddBudgetItem } from "../budgetItem/AddBudgetItem";
import { CheckIcon, PenIcon, TrashIcon } from "@phosphor-icons/react";
import { formatCurrency, getMonthsBetween, month } from "@/utils";
import { updateBudget, deleteBudget } from "@/actions/db";
import { useEffect, useMemo, useRef, useState } from "react";
import { ListBudgetItems } from "../budgetItem/listBudgetItems";
import { BudgetItemsTotal } from "../budgetItem/budgetItemsTotal";

export const ViewBudget = () => {
    const { selectedBudget, hasHydrated } = useBudgetStore();

    if (!hasHydrated) {
        return null;
    }

    return (
        <div className="view-budget">
            {selectedBudget && selectedBudget.name ? (
                <div className="view-budget__inner-wrapper">
                    <ViewBudgetHeader />

                    <ViewMonthsCarousel />

                    <ListBudgetItems />

                    <AddBudgetItem />

                    <BudgetItemsTotal />

                    <TotalizationComponent />
                </div>
            ) : (
                <p>No budget selected</p>
            )}
        </div>
    );
};

const TotalizationComponent = () => {
    const { budgets, budgetItems } = useBudgetStore();

    const budgetData = useMemo(() => {
        const values = budgetItems.reduce<Record<number | string, number>>(
            (acc, item) => {
                acc[item.budgetId] =
                    item.category === "income"
                        ? (acc[item.budgetId] || 0) + item.value
                        : (acc[item.budgetId] || 0) - item.value;

                return acc;
            },
            {},
        );

        return budgets.map((budget) => ({
            key: budget.id,
            name: budget.name,
            value: values[budget.id],
        }));
    }, [budgetItems, budgets]);

    return (
        <div className="budget-data-wrapper">
            <div className="budget-data-list">
                {budgetData.map((data) => {
                    return (
                        <div key={data.key} className="budget-data">
                            <div className="budget-data__name">{data.name}</div>
                            <div className="budget-data__value">
                                {formatCurrency(data.value)}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const ViewBudgetHeader = () => {
    const { selectedBudget, removeBudget, setSelectedBudget } =
        useBudgetStore();

    const [budgetName, setBudgetName] = useState<string>(
        selectedBudget?.name || "",
    );

    const [isUpdatingbudgetName, setIsUpdatingBudgetName] =
        useState<boolean>(false);

    const budgetNameRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const resetBudgetNameEdit = () => {
            setIsUpdatingBudgetName(false);
        };

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                resetBudgetNameEdit();
            }
        };

        const onDocumentBodyClick = (e: MouseEvent) => {
            const currentBudgetNameRef = budgetNameRef.current;

            if (
                currentBudgetNameRef &&
                currentBudgetNameRef.contains(e.target as Node)
            ) {
                return;
            }

            resetBudgetNameEdit();
        };

        window.addEventListener("keydown", onKeyDown);
        document.body.addEventListener("mousedown", onDocumentBodyClick);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.body.removeEventListener("mousedown", onDocumentBodyClick);
        };
    }, []);

    if (!selectedBudget) return null;

    return (
        <div
            className={
                isUpdatingbudgetName
                    ? "view-budget__header view-budget__header--isUpdating"
                    : "view-budget__header"
            }
        >
            {isUpdatingbudgetName ? (
                <>
                    <div
                        className="view-budget__header__update-name"
                        ref={budgetNameRef}
                    >
                        <form
                            onSubmit={async (e) => {
                                e.preventDefault();

                                if (selectedBudget.id) {
                                    const updated = await updateBudget(
                                        selectedBudget.id,
                                        {
                                            name: budgetName,
                                        },
                                    );

                                    if (!updated) return;

                                    useBudgetStore
                                        .getState()
                                        .updateBudget(updated);

                                    setSelectedBudget(updated);
                                }
                                setIsUpdatingBudgetName(false);
                            }}
                            id="update-budget-name-form"
                        >
                            <input
                                type="text"
                                value={budgetName}
                                autoFocus
                                onChange={(e) => {
                                    setBudgetName(e.target.value);
                                }}
                            />
                        </form>
                    </div>
                    <div className="view-budget__header__actions">
                        <button
                            className="icon view-budget__header__actions__save-icon"
                            type="submit"
                            form="update-budget-name-form"
                        >
                            <CheckIcon />
                        </button>
                    </div>
                </>
            ) : (
                <div className="view-budget__header__name">
                    <button
                        className="view-budget__header__name__button"
                        onClick={() => {
                            if (selectedBudget.name) {
                                setBudgetName(selectedBudget.name);
                            }
                            setIsUpdatingBudgetName(true);
                        }}
                    >
                        {selectedBudget.name}
                    </button>
                </div>
            )}

            {!isUpdatingbudgetName && (
                <div className="view-budget__header__actions">
                    <button
                        className="icon view-budget__header__actions__edit-icon"
                        onClick={() => {
                            if (selectedBudget.name) {
                                setBudgetName(selectedBudget.name);
                            }
                            setIsUpdatingBudgetName(!isUpdatingbudgetName);
                        }}
                    >
                        <PenIcon />
                    </button>
                    <button
                        className="icon view-budget__header__actions__delete-icon"
                        onClick={() => {
                            if (selectedBudget.id) {
                                removeBudget(selectedBudget.id);
                                deleteBudget(selectedBudget.id);
                            }
                        }}
                    >
                        <TrashIcon />
                    </button>
                </div>
            )}
        </div>
    );
};

const ViewMonthsCarousel = () => {
    const { budgetItems, budgetItemConfigurations } = useBudgetStore();

    const [dates, setDates] = useState<{
        startDate: Date | null;
        endDate: Date | null;
    }>({
        startDate: null,
        endDate: null,
    });

    const [currentDate, setCurrentDate] = useState<{
        month: number;
        year: number;
    }>({ month: 0, year: 0 }); /* Qual é o número da parcela atual, mês e ano */

    //const today = new Date();

    useEffect(() => {
        budgetItems.forEach(async (item) => {
            if (item.budgetItemConfigurationId) {
                const config = budgetItemConfigurations.filter(
                    (config) => config.id === item.budgetItemConfigurationId,
                )[0];

                if (config) {
                    setDates({
                        startDate: config.start_date,
                        endDate: config.end_date,
                    });
                }
            }
        });
    }, [budgetItems, budgetItemConfigurations]);

    const renderMonthList = () => {
        return (
            <div>
                <div className="month-list">
                    {dates.startDate &&
                        dates.endDate &&
                        getMonthsBetween(dates.startDate, dates.endDate).map(
                            (monthData) => (
                                <button
                                    key={`${monthData.year}-${monthData.month}`}
                                    className={
                                        monthData.month === currentDate.month &&
                                        monthData.year === currentDate.year
                                            ? "month-list__item--active"
                                            : "month-list__item"
                                    }
                                    onClick={() =>
                                        setCurrentDate({
                                            month: monthData.month,
                                            year: monthData.year,
                                        })
                                    }
                                >
                                    {month(monthData.month)} {monthData.year}
                                </button>
                            ),
                        )}
                </div>
            </div>
        );
    };

    return (
        <div className="view-budget__month-list">
            {renderMonthList()}

            {/* 
                            Selecionar as informações sobre os items desse orçamento e para cada item checar se ele é do tipo parcelamento; 
                            Se for parcelamento guardar as datas de início e fim do parcelamento. 
                            Determinar qual é a data mais antiga de início e a mais distante de término.
                            Com base nessas datas, criar um array de meses entre essas datas.
                            Para cada mês, criar uma lista de items que pertencem a esse mês.
                            Renderizar o carrossel com os meses e os items correspondentes a cada mês.
                        */}
        </div>
    );
};
