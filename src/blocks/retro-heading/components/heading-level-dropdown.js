/**
 * Heading Level Dropdown Component.
 *
 * Provides a UI for selecting heading levels H1-H6.
 *
 * @package ArcadeBuilder
 */

import { ToolbarGroup } from '@wordpress/components';
import { HeadingLevelIcon } from '@wordpress/block-editor';

/**
 * Dropdown control for heading levels.
 *
 * @param {Object}   props              Component props.
 * @param {number}   props.selectedLevel The currently selected heading level (1-6).
 * @param {Function} props.onChange      Callback for when the level changes.
 * @return {JSX.Element} The component.
 */
export default function HeadingLevelDropdown({ selectedLevel, onChange }) {
	return (
		<ToolbarGroup
			isCollapsed={ false }
			controls={ [ 1, 2, 3, 4, 5, 6 ].map( ( targetLevel ) => {
				const isActive = targetLevel === selectedLevel;
				return {
					icon: (
						<HeadingLevelIcon
							level={ targetLevel }
							isPressed={ isActive }
						/>
					),
					title: `Heading ${ targetLevel }`,
					isActive,
					onClick: () => onChange( targetLevel ),
				};
			} ) }
		/>
	);
}
