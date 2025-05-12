"use client";

import { useState } from "react";
import { stocks } from "./stocks";
import { type SortDescriptor, Table, Column, Row, Cell, TableBody, TableHeader, Checkbox } from "react-aria-components";

export function StockTable() {
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: "symbol",
    direction: "ascending",
  });

  const sortedItems = stocks.sort((a, b) => {
    const first = a[sortDescriptor.column as keyof typeof a].toLocaleString();
    const second =
      b[sortDescriptor.column as keyof typeof b].toLocaleString();
    let cmp = first.localeCompare(second);
    if (sortDescriptor.direction === "descending") {
      cmp *= -1;
    }
    return cmp;
  });

  return (
    <Table
      aria-label="Files"
      selectionMode="multiple"
      sortDescriptor={sortDescriptor}
      onSortChange={setSortDescriptor}
    >
      <TableHeader>
        <Column maxWidth={26} width={26}>
          <Checkbox slot="selection" className="inline-block" />
        </Column>
        <Column id="symbol" isRowHeader allowsSorting>
        {({ allowsSorting, sortDirection }) => (
          <span>
            Symbol
            {allowsSorting && (
              <span className="ml-1">
                {sortDirection === "ascending" ? "↑" : "↓"}
              </span>
            )}
          </span>
        )}
        </Column>
        <Column id="name" allowsSorting>
        {({ allowsSorting, sortDirection }) => (
          <span>
            Name
            {allowsSorting && (
              <span className="ml-1">
                {sortDirection === "ascending" ? "↑" : "↓"}
              </span>
            )}
          </span>
        )}
        </Column>
        <Column id="price" allowsSorting>
        {({ allowsSorting, sortDirection }) => (
          <span>
            Price
            {allowsSorting && (
              <span className="ml-1">
                {sortDirection === "ascending" ? "↑" : "↓"}
              </span>
            )}
          </span>
        )}
        </Column>
      </TableHeader>
      <TableBody items={sortedItems}>
        {(item) => (
          <Row className="cursor-pointer">
            <Cell>
              <Checkbox slot="selection" className="inline-block" />
            </Cell>
            <Cell>
              <span className="group-selected:bg-grey-70 group-selected:border-grey-80 group-selected:text-white border-grey-20 bg-grey-10 dark:bg-grey-90 rounded-sm border px-1 font-mono">
                {item.symbol}
              </span>
            </Cell>
            <Cell>{item.name}</Cell>
            <Cell>{item.price.toLocaleString()}</Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  )
}