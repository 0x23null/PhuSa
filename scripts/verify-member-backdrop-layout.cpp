// Compile with the Yoga source bundled by React Native; see docs/work-log.md.
// Model both the old direct absolute SVG and the new padding-free wrapper.
#include <yoga/Yoga.h>
#include <cassert>
#include <cmath>
#include <cstdio>
#include <initializer_list>

static void edges(YGNodeRef node) {
  YGNodeStyleSetPositionType(node, YGPositionTypeAbsolute);
  for (auto edge : {YGEdgeLeft, YGEdgeTop, YGEdgeRight, YGEdgeBottom}) {
    YGNodeStyleSetPosition(node, edge, 0);
  }
}

static bool close(float a, float b) { return std::abs(a - b) < .01; }

int main() {
  for (auto errata : {YGErrataAll, YGErrataNone}) {
    auto config = YGConfigNew();
    YGConfigSetErrata(config, errata);
    for (auto width : {280.f, 308.f, 344.f, 398.f}) {
      for (auto height : {176.f, 198.f, 246.f}) {
        for (auto padding : {16.f, 20.f}) {
          auto card = YGNodeNewWithConfig(config);
          YGNodeStyleSetWidth(card, width);
          YGNodeStyleSetHeight(card, height);
          YGNodeStyleSetPadding(card, YGEdgeAll, padding);

          auto old = YGNodeNewWithConfig(config);
          edges(old);
          YGNodeStyleSetWidthPercent(old, 100);
          YGNodeStyleSetHeightPercent(old, 100);
          YGNodeInsertChild(card, old, 0);
          YGNodeCalculateLayout(card, width, height, YGDirectionLTR);
          // RN's legacy errata reproduces the dark strips in the screenshot.
          if (errata == YGErrataAll) {
            assert(close(YGNodeLayoutGetWidth(old), width - 2 * padding));
            assert(close(YGNodeLayoutGetHeight(old), height - 2 * padding));
          }
          YGNodeRemoveChild(card, old);
          YGNodeFree(old);

          auto wrapper = YGNodeNewWithConfig(config);
          edges(wrapper);
          auto svg = YGNodeNewWithConfig(config);
          YGNodeStyleSetWidthPercent(svg, 100);
          YGNodeStyleSetHeightPercent(svg, 100);
          YGNodeInsertChild(wrapper, svg, 0);
          YGNodeInsertChild(card, wrapper, 0);
          YGNodeCalculateLayout(card, width, height, YGDirectionLTR);

          assert(close(YGNodeLayoutGetLeft(wrapper), 0));
          assert(close(YGNodeLayoutGetTop(wrapper), 0));
          assert(close(YGNodeLayoutGetWidth(wrapper), width));
          assert(close(YGNodeLayoutGetHeight(wrapper), height));
          assert(close(YGNodeLayoutGetLeft(svg), 0));
          assert(close(YGNodeLayoutGetTop(svg), 0));
          assert(close(YGNodeLayoutGetWidth(svg), width));
          assert(close(YGNodeLayoutGetHeight(svg), height));
          YGNodeFreeRecursive(card);
        }
      }
    }
    YGConfigFree(config);
  }
  std::puts("PASS: native Yoga card backdrop covers all four edges in 48 cases; old layout reproduces padding strips.");
}
