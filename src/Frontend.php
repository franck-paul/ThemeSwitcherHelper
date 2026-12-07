<?php

/**
 * @brief ThemeSwitcherHelper, a plugin for Dotclear 2
 *
 * @package Dotclear
 * @subpackage Plugins
 *
 * @author Franck Paul
 *
 * @copyright Franck Paul contact@open-time.net
 * @copyright GPL-2.0 https://www.gnu.org/licenses/gpl-2.0.html
 */
declare(strict_types=1);

namespace Dotclear\Plugin\ThemeSwitcherHelper;

use Dotclear\App;
use Dotclear\Helper\Process\TraitProcess;

class Frontend
{
    use TraitProcess;

    private static bool $preload = false;

    public static function init(): bool
    {
        return self::status(My::checkContext(My::FRONTEND));
    }

    public static function process(): bool
    {
        if (!self::status()) {
            return false;
        }

        App::behavior()->addBehaviors([
            // HEAD preload (before styles and other dotclear dependant scripts) - Dotclear 2.41+
            'publicHeadPreload' => function (): string {
                if (self::$preload === false) {
                    echo My::jsLoad('head.js');
                    self::$preload = true;
                }

                return '';
            },

            // HEAD content (after styles and other dotclear dependant scripts)
            'publicHeadContent' => function (): string {
                if (self::$preload === false) {
                    echo My::jsLoad('head.js');
                    self::$preload = true;
                }

                return '';
            },
            'initWidgets' => Widgets::initWidgets(...),
        ]);

        return true;
    }
}
