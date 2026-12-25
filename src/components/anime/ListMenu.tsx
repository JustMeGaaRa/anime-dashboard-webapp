'use client';

import { useState } from 'react';
import {
  Menu,
  MenuDivider,
  MenuGroup,
  MenuGroupHeader,
  MenuItem,
  MenuItemRadio,
  MenuList,
  MenuPopover,
  MenuTrigger,
} from '@fluentui/react-components';
import { DeleteRegular } from '@fluentui/react-icons';
import { LIST_LABELS, LIST_ORDER } from '@/lib/data';
import { ListDot } from './ListStatus';

interface ListMenuProps {
  /** A single element that opens the menu. */
  trigger: React.ReactElement;
  current: string | null;
  onSetList: (key: string) => void;
  onRemove: () => void;
}

export function ListMenu({ trigger, current, onSetList, onRemove }: ListMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <Menu
      open={open}
      onOpenChange={(_, data) => setOpen(data.open)}
      checkedValues={{ list: current ? [current] : [] }}
      onCheckedValueChange={(_, data) => {
        onSetList(data.checkedItems[0]);
        setOpen(false);
      }}
    >
      <MenuTrigger disableButtonEnhancement>{trigger}</MenuTrigger>
      <MenuPopover>
        <MenuList>
          <MenuGroup>
            <MenuGroupHeader>Move to list</MenuGroupHeader>
            {LIST_ORDER.map((key) => (
              <MenuItemRadio key={key} name="list" value={key} icon={<ListDot list={key} />}>
                {LIST_LABELS[key]}
              </MenuItemRadio>
            ))}
          </MenuGroup>
          {current && (
            <>
              <MenuDivider />
              <MenuItem icon={<DeleteRegular />} onClick={onRemove}>
                Remove from my list
              </MenuItem>
            </>
          )}
        </MenuList>
      </MenuPopover>
    </Menu>
  );
}
